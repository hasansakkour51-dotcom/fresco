"use client";

import type { Product } from "./products";

export async function showAddedToCartAlert(
  product: Pick<Product, "name">,
  quantity: number
): Promise<boolean> {
  const { default: Swal } = await import("sweetalert2");

  const result = await Swal.fire({
    icon: "success",
    title: "Added to your bag",
    text: `${quantity} × ${product.name} is now in your bag.`,
    showCancelButton: true,
    confirmButtonText: "View bag",
    cancelButtonText: "Keep browsing",
    buttonsStyling: false,
    reverseButtons: true,
    focusCancel: true,
    heightAuto: false,
    backdrop: "rgba(24, 13, 25, 0.62)",
    customClass: {
      popup: "fresco-swal-popup",
      icon: "fresco-swal-icon",
      title: "fresco-swal-title",
      htmlContainer: "fresco-swal-message",
      actions: "fresco-swal-actions",
      confirmButton: "fresco-swal-confirm",
      cancelButton: "fresco-swal-cancel",
      closeButton: "fresco-swal-close",
    },
  });

  return result.isConfirmed;
}
