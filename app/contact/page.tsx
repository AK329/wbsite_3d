import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Have questions about our reviews or want to suggest a gadget for us to explore? We'd love to hear from
              you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="Review request or feedback" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about the gadget you'd like us to review or any feedback you have..."
                      className="min-h-[120px]"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-6">Get in touch</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Email</h3>
                    <p className="text-muted-foreground">
                      <a href="mailto:info@3dgadgetbd.com" className="text-primary hover:underline">
                        info@3dgadgetbd.com
                      </a>
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Social Media</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p>
                        YouTube:{" "}
                        <a href="#" className="text-primary hover:underline">
                          @3DGadgetBD
                        </a>
                      </p>
                      <p>
                        Twitter:{" "}
                        <a href="#" className="text-primary hover:underline">
                          @3dgadgetbd
                        </a>
                      </p>
                      <p>
                        Instagram:{" "}
                        <a href="#" className="text-primary hover:underline">
                          @3dgadgetbd
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-3">Review Requests</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Interested in having your product reviewed? Send us details about your gadget, including
                  specifications, availability, and any unique features you'd like us to highlight in our 3D
                  exploration.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-3">Technical Support</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Having trouble viewing our 3D models? Make sure you're using a modern browser with WebGL support. For
                  the best experience, we recommend Chrome, Firefox, or Safari.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
