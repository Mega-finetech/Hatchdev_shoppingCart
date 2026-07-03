export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category?: string;
  rating?: number;
  originalPrice?: number;
  stock?: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name';

export class ShoppingCart {
  private items: CartItem[] = [];

  addItem(item: CartItem): void {
    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.items.push({ ...item });
    }
  }

  removeItem(id: string): void {
    const idx = this.items.findIndex(i => i.id === id);
    if (idx === -1) throw new Error(`Item "${id}" not found`);
    this.items.splice(idx, 1);
  }

  updateQuantity(id: string, quantity: number): void {
    const item = this.items.find(i => i.id === id);
    if (!item) throw new Error(`Item "${id}" not found`);
    if (quantity <= 0) {
      this.removeItem(id);
    } else {
      item.quantity = quantity;
    }
  }

  getItem(id: string): CartItem | undefined {
    return this.items.find(i => i.id === id);
  }

  getTotal(): number {
    return this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  getSubtotal(): number {
    return this.getTotal();
  }

  sort(sortBy: SortOption): CartItem[] {
    const sorted = [...this.items];
    switch (sortBy) {
      case 'price-asc': sorted.sort((a, b) => a.price - b.price); break;
      case 'price-desc': sorted.sort((a, b) => b.price - a.price); break;
      case 'name': sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return sorted;
  }

  searchByName(query: string): CartItem[] {
    const lower = query.toLowerCase();
    return this.items.filter(i => i.name.toLowerCase().includes(lower));
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  clear(): void {
    this.items = [];
  }

  get itemCount(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  get uniqueItemCount(): number {
    return this.items.length;
  }
}
