import { useState, useCallback, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { ArrowLeft, Ruler } from "lucide-react";
import NikeLogo from "@/components/NikeLogo";
import Footer from "@/components/Footer";
import SizeGuide from "@/components/SizeGuide";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, dragFree: false });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi, onSelect]);

  if (!product) {
    return (
      <div className="nike-container py-20 text-center">
        <p>Produto não encontrado.</p>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!selectedSize) return;
    window.open(product.checkoutUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50">
        <div className="bg-background/80 backdrop-blur-md border-b border-border">
          <div className="nike-container flex items-center justify-between h-12">
            <button onClick={() => navigate("/")} className="w-8 h-8 flex items-center justify-center">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <NikeLogo className="h-10" variant="dark" />
            <div className="w-8" />
          </div>
        </div>
      </div>

      {/* Image Slider */}
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {product.images.map((img, i) => (
              <div key={i} className="min-w-0 flex-[0_0_100%] aspect-[3/4] bg-muted overflow-hidden">
                <img
                  src={img}
                  alt={`${product.name} - Imagem ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {product.images.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                i === currentSlide ? "bg-foreground w-4" : "bg-foreground/30 w-1.5"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="nike-container py-5">
        <p className="text-sm text-muted-foreground mb-1">{product.subtitle}</p>
        <h1 className="text-2xl font-black tracking-tighter leading-tight mb-2">
          {product.name}
        </h1>
        <div className="flex items-center gap-3 mb-4">
          <span className="price-old text-base">{product.originalPrice}</span>
          <span className="text-lg font-bold text-accent">R$ 0,00</span>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          {product.description}
        </p>

        {/* Size Picker */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">Tamanho</h3>
            <button
              onClick={() => setSizeGuideOpen(true)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Ruler className="w-3.5 h-3.5" />
              Guia de tamanhos
            </button>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.sizes.map((size) => (
              <motion.button
                key={size}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedSize(size)}
                className={`h-12 rounded-sm text-sm font-medium transition-all duration-150 ${
                  selectedSize === size
                    ? "bg-foreground text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                {size}
              </motion.button>
            ))}
          </div>
        </div>

        <p className="text-xs text-accent font-semibold animate-pulse-stock">
          Estoque limitado — Pague apenas o frete
        </p>
      </div>

      <Footer />

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 z-40">
        <div className="max-w-md mx-auto">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleCheckout}
            disabled={!selectedSize}
            className={`w-full py-4 rounded-full font-bold text-base transition-opacity ${
              selectedSize
                ? "bg-foreground text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {selectedSize ? "RESGATAR AGORA" : "SELECIONE UM TAMANHO"}
          </motion.button>
        </div>
      </div>

      <SizeGuide open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
};

export default ProductPage;
