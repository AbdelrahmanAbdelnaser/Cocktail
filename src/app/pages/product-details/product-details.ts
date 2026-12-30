import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBagShopping } from '@fortawesome/free-solid-svg-icons';
import { faTruck } from '@fortawesome/free-regular-svg-icons';

import { ROUTE_TOKENS } from '../../constants/route-tokens';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product-details',
  imports: [FontAwesomeModule, RouterLink, DecimalPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {
  // ==================== Constants & Icons ====================

  /** Font Awesome icons used in the product details page. */
  readonly shopIcon = faBagShopping;
  readonly truckIcon = faTruck;

  /** Centralized application route paths. */
  readonly routePath = ROUTE_TOKENS;

  // ==================== Dependency Injection ====================

  /** Provides access to the current route parameters. */
  private readonly route = inject(ActivatedRoute);

  /** Handles product retrieval and recommendations. */
  private readonly productService = inject(ProductService);

  /** Handles shopping cart operations. */
  private readonly cartService = inject(CartService);

  // ==================== Signals ====================

  /** Stores the IDs of currently expanded product information sections. */
  readonly visibleSections = signal<Set<number>>(new Set());

  /** Stores the currently selected product color. */
  readonly selectedColor = signal<string>('oat');

  /** Stores the currently selected product size. */
  readonly selectedSize = signal<string>('Regular');

  /** Stores the selected product quantity. */
  readonly quantity = signal<number>(1);

  /** Stores the index of the currently displayed product image. */
  readonly selectedImage = signal<number>(0);

  // ==================== Route Parameters ====================

  /** Converts the current route product ID into a reactive signal. */
  readonly productId = toSignal(
    this.route.paramMap.pipe(map((params) => Number(params.get('id')))),
    { initialValue: 0 },
  );

  // ==================== Product Data ====================

  /** Retrieves the available products from the product service. */
  private readonly products = this.productService.getProducts();

  // ==================== Computed Signals ====================

  /** Returns the product matching the current route ID. */
  readonly selectedProduct = computed(() =>
    this.products().find((product) => product.id === this.productId()),
  );

  /** Returns four randomly selected products for recommendations. */
  readonly suggestedProducts = computed(() =>
    this.productService.randomProducts(this.products(), 4),
  );

  // ==================== Effects ====================

  /**
   * Resets product customization options whenever the route product ID changes.
   * Prevents previous product selections from affecting the newly selected product.
   */
  private readonly resetProductOptions = effect(() => {
    const id = this.productId();

    if (!id) return;

    this.selectedColor.set('oat');
    this.selectedSize.set('Regular');
    this.quantity.set(1);
    this.selectedImage.set(0);
    this.visibleSections.set(new Set());
  });

  // ==================== Product Information Methods ====================

  /**
   * Toggles the visibility of a product information section.
   *
   * @param id - The unique identifier of the section.
   */
  toggleSection(id: number): void {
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

  // ==================== Product Customization Methods ====================

  /**
   * Updates the currently selected product color.
   *
   * @param id - The identifier of the selected color.
   */
  setColor(id: string): void {
    this.selectedColor.set(id);
  }

  /**
   * Updates the currently selected product size.
   *
   * @param id - The identifier of the selected size.
   */
  setSize(id: string): void {
    this.selectedSize.set(id);
  }

  /**
   * Updates the currently displayed product image.
   *
   * @param id - The index of the selected image.
   */
  setImage(id: number): void {
    this.selectedImage.set(id);
  }

  // ==================== Quantity Methods ====================

  /** Increases the selected product quantity by one. */
  increaseQuantity(): void {
    this.quantity.update((current) => current + 1);
  }

  /** Decreases the selected product quantity without going below one. */
  decreaseQuantity(): void {
    this.quantity.update((current) => (current > 1 ? current - 1 : current));
  }

  // ==================== Cart Methods ====================

  /**
   * Adds the selected product configuration to the shopping cart.
   * Includes the selected color, size, and quantity.
   */
  addToCart(): void {
    const product = this.selectedProduct();

    if (!product) return;

    const orderProduct = {
      ...product,
      orderColor: this.selectedColor(),
      orderSize: this.selectedSize(),
      orderQuantity: this.quantity(),
    };

    this.cartService.addToCart(orderProduct);
  }
}
