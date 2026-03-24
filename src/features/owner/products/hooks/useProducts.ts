import { useEffect, useMemo, useState } from "react";
import { type Product } from "../../types/product.type";
import api from "../../../../api/axios";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";

const allFilter = "All";

type ProductsApiItem = {
    id: string;
    productCode: string;
    name: string;
    category: string;
    salePrice: number;
    costPrice: number;
    openingStock: number;
    reorderLevel: number;
    unit: string;
    status: "ACTIVE" | "INACTIVE";
};

type ProductsApiPage = {
    content: ProductsApiItem[];
};

function toProduct(item: ProductsApiItem): Product {
    return {
        id: item.id,
        code: item.productCode,
        name: item.name,
        category: item.category,
        salePrice: item.salePrice,
        costPrice: item.costPrice,
        openingStock: item.openingStock,
        reorderLevel: item.reorderLevel,
        unit: item.unit,
        status: item.status,
    };
}

function getAxiosErrorMessage(error: unknown) {
    if (error instanceof AxiosError) {
        const data = error.response?.data;

        if (data && typeof data === "object") {
            const maybeMessage = (data as { message?: unknown; error?: unknown }).message
                ?? (data as { message?: unknown; error?: unknown }).error;

            if (typeof maybeMessage === "string" && maybeMessage.trim()) {
                return maybeMessage;
            }
        }

        if (error.response?.status) {
            return `Request failed with status ${error.response.status}.`;
        }
    }

    return "Something went wrong. Please try again.";
}

export const useProducts = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState(allFilter);
    const [products, setProducts] = useState<Product[]>([]);
    const [deletingProductId, setDeletingProductId] = useState<string | null>(null);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    function fetchProducts() {
        api.get<ProductsApiPage>("/products", {
            params: {
                page: 0,
                size: 100,
            },
        })
            .then((response) => {
                const items = Array.isArray(response.data?.content) ? response.data.content : [];
                setProducts(items.map(toProduct));
            })
            .catch((error) => {
                console.error("Error fetching products:", error);
                setProducts([]);
            });
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    function onEditProduct(product: Product) {
        navigate(`/owner/products/edit/${product.id}`, {
            state: {
                product,
            },
        });
    }

    function onDeleteProduct(product: Product) {
        setDeleteError(null);
        setProductToDelete(product);
    }

    function closeDeleteModal() {
        if (deletingProductId) {
            return;
        }

        setProductToDelete(null);
        setDeleteError(null);
    }

    async function confirmDeleteProduct() {
        if (!productToDelete) {
            return;
        }

        setDeletingProductId(productToDelete.id);
        setDeleteError(null);
        try {
            await api.delete(`/products/${productToDelete.id}`);
            setProducts((current) => current.filter((item) => item.id !== productToDelete.id));
            setProductToDelete(null);
        } catch (error) {
            setDeleteError(getAxiosErrorMessage(error));
        } finally {
            setDeletingProductId(null);
        }
    }

    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(products.map((product) => product.category)));
        return [allFilter, ...uniqueCategories];
    }, [products]);

    const filteredProducts = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return products.filter((product) => {
            const matchesCategory = categoryFilter === allFilter || product.category === categoryFilter;
            const matchesSearch =
                normalizedSearch.length === 0 ||
                product.code.toLowerCase().includes(normalizedSearch) ||
                product.name.toLowerCase().includes(normalizedSearch);

            return matchesCategory && matchesSearch;
        });
    }, [products, search, categoryFilter]);

    return {
        products,
        filteredProducts,
        categories,
        search,
        setSearch,
        categoryFilter,
        setCategoryFilter,
        deletingProductId,
        productToDelete,
        deleteError,
        onEditProduct,
        onDeleteProduct,
        closeDeleteModal,
        confirmDeleteProduct,
        refetchProducts: fetchProducts,
    };
};