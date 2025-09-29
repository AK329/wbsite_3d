import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const featuredProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Smartphone",
    rating: 4.8,
    image: "/iphone-15-pro-max-sleek-design.jpg",
    description: "Revolutionary titanium design with advanced camera system",
  },
  {
    id: 2,
    name: "MacBook Pro M3",
    category: "Laptop",
    rating: 4.9,
    image: "/macbook-pro-m3-minimalist-setup.jpg",
    description: "Unprecedented performance with M3 chip technology",
  },
  {
    id: 3,
    name: "AirPods Pro 2",
    category: "Audio",
    rating: 4.7,
    image: "/airpods-pro-2-wireless-earbuds.jpg",
    description: "Adaptive transparency and personalized spatial audio",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6">
              Tech Reviews
              <br />
              <span className="text-primary">Without Limitation</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty mb-8 leading-relaxed">
              Discover cutting-edge gadgets through immersive 3D models and comprehensive reviews. Experience technology
              like never before.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Explore Reviews
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/gallery">View 3D Gallery</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Latest Reviews</h2>
            <p className="text-muted-foreground text-lg">Our most recent in-depth gadget reviews and 3D explorations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:border-primary/50 transition-colors">
                <CardContent className="p-0">
                  <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary font-medium">{product.category}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-muted-foreground">★</span>
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Experience Technology in 3D</h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Explore our interactive 3D gallery featuring detailed models of the latest gadgets. Rotate, zoom, and
            examine every detail before making your decision.
          </p>
          <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/gallery">View 3D Gallery</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
