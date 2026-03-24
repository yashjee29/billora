import { useMemo, useState } from "react";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import { useAuth, clearAccessToken, setAccessToken, type AuthUser } from "../context/AuthContext";

export type Banner = null | { type: "success" | "error"; text: string };
export type Step = "credentials" | "otp" | "done";

const PENDING_STORES_STORAGE_KEY = "billora_pending_stores";

type StoreForSelection = {
  id: string;
  name: string;
  address: string;
  city: string;
  branch: string;
};

function normalizeRole(role: string) {
  return role.trim().toLowerCase();
}

function extractPendingEmailFromLoginResponse(payload: unknown, fallbackEmail: string): string {
  if (!payload || typeof payload !== "object") return fallbackEmail;

  const root = payload as Record<string, unknown>;
  const emailValue = root.email;

  if (typeof emailValue === "string" && emailValue.trim()) {
    return emailValue.trim();
  }

  return fallbackEmail;
}

function extractAccessTokenFromVerifyOtpResponse(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const root = payload as Record<string, unknown>;
  const token = root.accessToken ?? root.access_token ?? root.token;
  return typeof token === "string" && token.trim() ? token.trim() : null;
}

function extractStoresFromVerifyOtpResponse(payload: unknown): StoreForSelection[] {
  if (!payload || typeof payload !== "object") return [];

  const root = payload as Record<string, unknown>;
  const storesRaw = root.stores;
  if (!Array.isArray(storesRaw)) return [];

  return storesRaw
    .map((item, index): StoreForSelection | null => {
      if (!item || typeof item !== "object") return null;

      const membership = item as Record<string, unknown>;
      const storeRaw = membership.store;
      const useNestedStore = storeRaw && typeof storeRaw === "object";
      const store = useNestedStore ? (storeRaw as Record<string, unknown>) : membership;

      const id = typeof store.id === "string" && store.id.trim()
        ? store.id.trim()
        : (typeof membership.storeId === "string" && membership.storeId.trim() ? membership.storeId.trim() : `STORE-${index + 1}`);

      const name = typeof store.name === "string" && store.name.trim()
        ? store.name.trim()
        : "Unnamed Store";

      const addressLine1 = typeof store.addressLine1 === "string" ? store.addressLine1.trim() : "";
      const addressLine2 = typeof store.addressLine2 === "string" ? store.addressLine2.trim() : "";
      const address = [addressLine1, addressLine2].filter(Boolean).join(", ") || "Address not available";

      const city = typeof store.city === "string" && store.city.trim()
        ? store.city.trim()
        : "Unknown City";

      const branch = typeof store.code === "string" && store.code.trim()
        ? store.code.trim()
        : (typeof membership.role === "string" && membership.role.trim() ? membership.role.trim() : "Branch");

      return { id, name, address, city, branch };
    })
    .filter((item): item is StoreForSelection => item !== null);
}

function buildUserFromMe(payload: unknown): AuthUser | null {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as Record<string, unknown>;

  const roleValue = data.role;
  if (typeof roleValue !== "string" || !roleValue.trim()) return null;

  return {
    ...data,
    role: normalizeRole(roleValue as string),
    id: (data.userId ?? data.id) as string | number | undefined,
    name: typeof data.firstName === "string" ? data.firstName
        : typeof data.firstname === "string" ? data.firstname
        : typeof data.name === "string" ? data.name
        : (data.email as string | undefined),
    email: typeof data.email === "string" ? data.email : undefined,
  };
}

function getAxiosErrorMessage(error: unknown) {
  if (error instanceof AxiosError) {
    const data = error.response?.data;

    if (data && typeof data === "object") {
      const maybeMessage = (data as { message?: unknown; error?: unknown }).message ?? (data as { message?: unknown; error?: unknown }).error;
      if (typeof maybeMessage === "string" && maybeMessage.trim()) return maybeMessage;
    }

    if (error.response?.status) {
      return `Login failed with status ${error.response.status}.`;
    }

    return "Unable to connect to auth server. Please check backend and try again.";
  }

  return "Unable to complete login. Please try again.";
}

export function useLoginForm() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [banner, setBanner] = useState<Banner>(null);

  const [step, setStep] = useState<Step>("credentials");
  const [otp, setOtp] = useState("");
  const [otpTarget, setOtpTarget] = useState<string>("");
  const [pendingEmail, setPendingEmail] = useState("");

  const canSubmitCredentials = useMemo(
    () => login.trim().length > 0 && password.length > 0 && !isSending,
    [login, password, isSending]
  );

  const canVerifyOtp = useMemo(
    () => otp.trim().length === 6 && !isSending,
    [otp, isSending]
  );

  async function onSubmitCredentials(e: React.FormEvent) {
    e.preventDefault();
    setBanner(null);

    if (!login.trim() || !password) {
      setBanner({ type: "error", text: "Enter your login and password." });
      return;
    }

    setIsSending(true);

    try {
      const res = await api.post("/auth/login", {
        email: login.trim(),
        password,
      });
      const resolvedEmail = extractPendingEmailFromLoginResponse(res.data, login.trim());
      setPendingEmail(resolvedEmail);
      setOtpTarget(resolvedEmail);
      setStep("otp");
      setOtp("");
      setBanner({ type: "success", text: "OTP sent. Enter the 6-digit code to verify." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      setIsSending(false);
      return;
    }

    setIsSending(false);
  }

  async function onVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setBanner(null);

    if (otp.trim().length !== 6) {
      setBanner({ type: "error", text: "Enter the 6-digit OTP." });
      return;
    }

    if (!pendingEmail.trim()) {
      setIsSending(false);
      setBanner({ type: "error", text: "Login session expired. Please sign in again." });
      setStep("credentials");
      return;
    }

    setIsSending(true);

    let verifyPayload: unknown;

    try {
      const res = await api.post("/auth/verify-otp", {
        email: pendingEmail,
        otp: otp.trim(),
      });
      verifyPayload = res.data;
    } catch (error) {
      setIsSending(false);
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
      return;
    }

    const accessToken = extractAccessTokenFromVerifyOtpResponse(verifyPayload);

    if (accessToken) {
      // Persist token and attach to future requests before calling /me
      setAccessToken(accessToken);

      let resolvedUser: AuthUser | null = null;

      try {
        const meRes = await api.get("/auth/me");
        resolvedUser = buildUserFromMe(meRes.data);
      } catch (error) {
        setIsSending(false);
        setBanner({ type: "error", text: getAxiosErrorMessage(error) });
        return;
      }

      if (!resolvedUser) {
        setIsSending(false);
        setBanner({ type: "error", text: "Could not load user profile. Please try again." });
        return;
      }

      setIsSending(false);
      setStep("done");
      setUser(resolvedUser);

      if (resolvedUser.role === "owner") {
        navigate("/owner");
        return;
      }

      navigate("/select-store");
      return;
    }

    const stores = extractStoresFromVerifyOtpResponse(verifyPayload);

    clearAccessToken();
    localStorage.setItem(PENDING_STORES_STORAGE_KEY, JSON.stringify(stores));
    setUser({
      role: "shop_user",
      email: pendingEmail,
      name: pendingEmail,
    });

    setIsSending(false);
    setStep("done");
    setBanner({
      type: stores.length > 0 ? "success" : "error",
      text: stores.length > 0
        ? "OTP verified. Select a store to continue."
        : "OTP verified, but no stores are assigned to this user yet.",
    });
    navigate("/select-store");
  }

  function onTypeOtp(rawValue: string) {
    setOtp(rawValue.replace(/\D/g, "").slice(0, 6));
  }

  async function resendOtp() {
    if (!pendingEmail.trim()) {
      setBanner({ type: "error", text: "Please login first to request OTP." });
      return;
    }

    setBanner(null);
    setOtp("");
    setIsSending(true);

    try {
      await api.post("/auth/resend-otp", {
        email: pendingEmail,
      });
      setBanner({ type: "success", text: "OTP resent. Check your inbox." });
    } catch (error) {
      setBanner({ type: "error", text: getAxiosErrorMessage(error) });
    } finally {
      setIsSending(false);
    }
  }

  function changeLogin() {
    setStep("credentials");
    setOtp("");
    setPendingEmail("");
    setBanner(null);
  }

  function backToLogin() {
    setStep("credentials");
    setOtp("");
    setBanner(null);
    setPassword("");
    setPendingEmail("");
  }

  return {
    login,
    setLogin,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    isSending,
    banner,
    step,
    otp,
    otpTarget,
    canSubmitCredentials,
    canVerifyOtp,
    onSubmitCredentials,
    onVerifyOtp,
    onTypeOtp,
    resendOtp,
    changeLogin,
    backToLogin,
  };
}
