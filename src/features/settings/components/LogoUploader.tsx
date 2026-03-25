import { Upload } from "lucide-react";
import { useRef, useState } from "react";

interface Props {
  onFileSelect?: (file: File) => void;
}

export default function LogoUploader({ onFileSelect }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onFileSelect?.(file);
  }

  return (
    <div className="space-y-2">
      <label className="text-sm text-white/60">Company Logo</label>

      <div
        onClick={() => inputRef.current?.click()}
        className="border border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer 
                   hover:border-white/20 transition bg-black/30 mt-1"
      >
        {preview ? (
          <img
            src={preview}
            alt="Logo Preview"
            className="mx-auto max-h-32 object-contain"
          />
        ) : (
          <>
            <Upload className="mx-auto mb-3 text-white/40" />
            <p className="text-sm text-white/60">
              Click to upload logo
            </p>
            <p className="text-xs text-white/40 mt-1">
              PNG, JPG up to 2MB
            </p>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </div>
  );
}