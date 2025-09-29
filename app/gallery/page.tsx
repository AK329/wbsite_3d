import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const gadgets3D = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphone",
    image: "/iphone-15-pro-3d-model-render.jpg",
    modelUrl: "#",
  },
  {
    id: 2,
    name: "MacBook Air M2",
    category: "Laptop",
    image: "/macbook-air-m2-3d-model.jpg",
    modelUrl: "#",
  },
  {
    id: 3,
    name: "AirPods Max",
    category: "Audio",
    image: "/airpods-max-3d-headphones.jpg",
    modelUrl: "#",
  },
  {
    id: 4,
    name: 'iPad Pro 12.9"',
    category: "Tablet",
    image: "/ipad-pro-3d-tablet-model.jpg",
    modelUrl: "#",
  },
  {
    id: 5,
    name: "Apple Watch Ultra",
    category: "Wearable",
    image: "/apple-watch-ultra-3d-smartwatch.jpg",
    modelUrl: "#",
  },
  {
    id: 6,
    name: "Sony WH-1000XM5",
    category: "Audio",
    image: "/sony-wh-1000xm5-3d-headphones.jpg",
    modelUrl: "#",
  },
]

const categories = ["All", "Smartphone", "Laptop", "Audio", "Tablet", "Wearable"]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">3D Model Gallery</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Explore our collection of interactive 3D models. Click and drag to rotate, scroll to zoom, and discover
              every detail.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className={category === "All" ? "bg-primary text-primary-foreground" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* 3D Models Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gadgets3D.map((gadget) => (
              <Card
                key={gadget.id}
                className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <CardContent className="p-0">
                  <div className="aspect-square overflow-hidden rounded-t-lg bg-secondary/20">
                    <img
                      src={gadget.image || "/placeholder.svg"}
                      alt={`${gadget.name} 3D model`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary font-medium">{gadget.category}</span>
                      <Button size="sm" variant="ghost" className="text-xs">
                        View 3D
                      </Button>
                    </div>
                    <h3 className="text-lg font-semibold">{gadget.name}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Models
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
