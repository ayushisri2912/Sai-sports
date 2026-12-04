import { useCallback, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import ProductBreadcrumb from "../components/products/details/ProductBreadcrumb";
import ProductGallery from "../components/products/details/ProductGallery";
import ProductInformation from "../components/products/details/ProductInformation";
import ProductSpecifications from "../components/products/details/ProductSpecifications";
import RelatedProducts from "../components/products/details/RelatedProducts";
import QuoteModal from "../components/products/details/QuoteModal";
import { getProductById } from "../data/productsData";
import { useProductHeroDetailsAnimation } from "../hooks/useProductDetailsAnimation";

const ProductDetailsContent = ({ product }) => {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const detailsMainRef = useRef(null);
  const quoteTriggerRef = useRef(null);

  useProductHeroDetailsAnimation(detailsMainRef, product.id);

  const handleOpenQuoteModal = useCallback((triggerEl) => {
    quoteTriggerRef.current = triggerEl ?? null;
    setQuoteModalOpen(true);
  }, []);

  const handleCloseQuoteModal = useCallback(() => {
    setQuoteModalOpen(false);
    requestAnimationFrame(() => {
      quoteTriggerRef.current?.focus();
    });
  }, []);

  return (
    <main className="w-full overflow-x-clip bg-white">
      <ProductBreadcrumb productName={product.name} />

      {/* Main Two-Column Editorial Product Section (50% / 50%) */}
      <section
        ref={detailsMainRef}
        aria-label={product.name}
        className="w-full bg-white py-5 sm:py-6 lg:py-7"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-9 xl:gap-10 items-stretch">
            <ProductGallery
              key={product.id}
              images={product.images}
              fallbackImage={product.image}
              productName={product.name}
              productId={product.id}
            />

            <ProductInformation
              product={product}
              onOpenQuoteModal={handleOpenQuoteModal}
            />
          </div>
        </div>
      </section>

      <ProductSpecifications product={product} />

      <RelatedProducts currentProduct={product} />

      {quoteModalOpen && (
        <QuoteModal
          isOpen={quoteModalOpen}
          productName={product.name}
          onClose={handleCloseQuoteModal}
        />
      )}
    </main>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) {
    return (
      <main className="w-full overflow-x-clip bg-white">
        <ProductBreadcrumb />
        <section
          aria-label="Product Not Found"
          className="site-container py-14 sm:py-20 text-center"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#38834B]">
            CATALOGUE ITEM UNAVAILABLE
          </p>
          <h1 className="mt-2.5 font-heading text-[32px] sm:text-[40px] font-bold tracking-[-0.025em] text-[#243B60]">
            Product Not Found
          </h1>
          <p className="mt-3 mx-auto max-w-[460px] text-[15px] sm:text-[16px] leading-[1.6] text-[#60656B]">
            The requested apparel item could not be found or may have moved in
            our collection.
          </p>
          <div className="mt-7">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-[#243B60] px-6 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#38834B]"
            >
              <ArrowLeft size={16} strokeWidth={1.85} aria-hidden="true" />
              <span>Back to Products</span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return <ProductDetailsContent key={product.id} product={product} />;
};

export default ProductDetails;
