import React from "react";

interface ReviewPageProps {
  params: {
    productId: string;
    reviewId: string;
  };
}

export default function ReviewPage({ params }: ReviewPageProps) {
  const { productId, reviewId } = params;

  return (
    <div>
      <h1>
        Review {reviewId} for Product {productId}
      </h1>
      <p>This is the detailed review content.</p>
    </div>
  );
}
