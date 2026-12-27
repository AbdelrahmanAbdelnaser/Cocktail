import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBagShopping } from '@fortawesome/free-solid-svg-icons';
import { faTruck } from '@fortawesome/free-regular-svg-icons';

import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-details',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {
  // ==================== Icons & Constants ====================

  shopIcon = faBagShopping;
  truckIcon = faTruck;
  routePath = ROUTE_TOKENS;

  // ==================== Dependencies Injection ====================

  route = inject(ActivatedRoute);

  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  // ==================== Signals ====================

  /** Tracks which product information sections are currently visible. */
  visibleSections = signal<Set<number>>(new Set());

  /** Stores the currently selected product color. */
  selectedColor = signal<string>('oat');

  /** Stores the currently selected product size. */
  selectedSize = signal<string>('Regular');

  /** Stores the selected product quantity. */
  quantity = signal<number>(1);

  // ==================== Computed Signals ====================

  /** Gets the product ID from the current route parameters. */
  productId = toSignal(this.route.paramMap.pipe(map((params) => Number(params.get('id')))), {
    initialValue: 0,
  });

  /** Resets product selections whenever the selected product changes. */
  resetProductOptions = effect(() => {
    const id = this.productId();

    if (!id) return;

    this.selectedColor.set('oat');
    this.selectedSize.set('Regular');
    this.quantity.set(1);
    this.visibleSections.set(new Set());
  });

  /** Returns the product matching the current route ID. */
  private readonly products = this.productService.getProducts();

  selectedProduct = computed(() => {
    return this.products().filter((p) => p.id === this.productId());
  });

  /** Returns four randomly selected products for recommendations. */
  suggestedProducts = computed(() => {
    return this.productService.randomProducts(this.products(), 4);
  });

  // ==================== Methods ====================

  /**
   * Toggles the visibility of a product information section.
   * @param id - The unique identifier of the section.
   */
  toggleSection(id: number) {
    this.visibleSections.update((current) => {
      const updated = new Set(current);

      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }

      return updated;
    });
  }

  /**
   * Updates the selected product color.
   * @param id - The selected color identifier.
   */
  setColor(id: string) {
    this.selectedColor.set(id);
  }

  /**
   * Updates the selected product size.
   * @param id - The selected size identifier.
   */
  setSize(id: string) {
    this.selectedSize.set(id);
  }

  /** Increases the selected product quantity by one. */
  increaseQuantity() {
    this.quantity.update((current) => current + 1);
  }

  /** Decreases the quantity without allowing it to go below one. */
  decreaseQuantity() {
    this.quantity.update((current) => {
      return current > 1 ? current - 1 : current;
    });
  }

  /** Adds the selected product configuration to the shopping cart. */
  addToCart() {
    const product = this.selectedProduct()[0];
    if (!product) return;

    const orderProduct = {
      ...this.selectedProduct()[0],
      orderColor: this.selectedColor(),
      orderSize: this.selectedSize(),
      orderQuantity: this.quantity(),
    };

    this.cartService.addToCart(orderProduct);
  }
}
