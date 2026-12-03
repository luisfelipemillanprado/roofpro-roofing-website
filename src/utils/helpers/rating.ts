/* catalog-wide rating: every product's reviews summed, the score weighted by them */
export const catalogRating = (items: readonly { rating: number; reviews: number }[]) => {
  const reviews = items.reduce((sum, item) => sum + item.reviews, 0);
  const score = items.reduce((sum, item) => sum + item.rating * item.reviews, 0) / reviews;
  return { score: Math.round(score * 10) / 10, reviews };
};
