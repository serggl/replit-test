import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/store";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, total, clearCart } = useCart();

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: { items: string; total: string; customerEmail?: string }) => {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
      if (!res.ok) throw new Error('Failed to create order');
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Order Placed Successfully",
        description: "Thank you for your order! We'll have it ready shortly.",
      });
      clearCart();
      setIsOpen(false);
    },
    onError: () => {
      toast({
        title: "Order Failed",
        description: "There was an error placing your order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCheckout = () => {
    const orderData = {
      items: JSON.stringify(items),
      total: total().toFixed(2),
      customerEmail: undefined,
    };
    createOrderMutation.mutate(orderData);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col bg-background/95 backdrop-blur-xl border-l border-border">
        <SheetHeader>
          <SheetTitle className="font-heading text-2xl text-primary">Your Order</SheetTitle>
        </SheetHeader>
        
        <ScrollArea className="flex-1 -mx-6 px-6 my-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
              <p>Your cart is empty</p>
              <Button 
                variant="link" 
                onClick={() => {
                  setIsOpen(false);
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-testid="button-browse-menu"
              >
                Browse Menu
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-start space-x-4" data-testid={`cart-item-${item.id}`}>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="h-16 w-16 rounded-md object-cover bg-muted"
                  />
                  <div className="flex-1 space-y-1">
                    <h4 className="font-medium font-heading text-foreground" data-testid={`cart-item-name-${item.id}`}>{item.name}</h4>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm w-4 text-center" data-testid={`cart-quantity-${item.id}`}>{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <div className="flex-1" />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeItem(item.id)}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {items.length > 0 && (
          <div className="space-y-4 pt-4">
            <Separator />
            <div className="flex justify-between text-lg font-medium">
              <span>Total</span>
              <span data-testid="cart-total">${total().toFixed(2)}</span>
            </div>
            <SheetFooter>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg" 
                onClick={handleCheckout}
                disabled={createOrderMutation.isPending}
                data-testid="button-checkout"
              >
                {createOrderMutation.isPending ? "Processing..." : "Checkout"}
              </Button>
            </SheetFooter>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
