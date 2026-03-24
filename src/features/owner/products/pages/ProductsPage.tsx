import ProductsHeader from "../panels/ProductsHeader";
import ProductsTable from "../panels/ProductsTable";
import ProductsFilters from "../panels/ProductsFilters";
import { useProducts } from "../hooks/useProducts";
import DeleteProductModal from "../components/DeleteProductModal";

const ProductsPage = () => {
    const {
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
    } = useProducts();

    return(
        <div className="space-y-6">
            <ProductsHeader />
            <ProductsFilters
                categories={categories}
                activeCategory={categoryFilter}
                onCategoryChange={setCategoryFilter}
                search={search}
                onSearchChange={setSearch}
            />
            <ProductsTable
                products={filteredProducts}
                totalProducts={products.length}
                deletingProductId={deletingProductId}
                onEditProduct={onEditProduct}
                onDeleteProduct={onDeleteProduct}
            />

            <DeleteProductModal
                isOpen={Boolean(productToDelete)}
                productName={productToDelete?.name ?? "this product"}
                isDeleting={Boolean(deletingProductId)}
                errorMessage={deleteError}
                onCancel={closeDeleteModal}
                onConfirm={confirmDeleteProduct}
            />
        </div>
    )
}

export default ProductsPage;