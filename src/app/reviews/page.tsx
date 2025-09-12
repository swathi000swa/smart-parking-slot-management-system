
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/dashboard/header';
import ReviewCard from '@/components/reviews/review-card';
import ReviewForm from '@/components/reviews/review-form';
import { placeholderImages } from '@/lib/placeholder-images';
import { mockReviews } from '@/lib/reviews';
import type { Review } from '@/lib/types';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const reviewsBg = placeholderImages.find(p => p.id === 'reviews-bg');

  const handleAddReview = (review: Omit<Review, 'id' | 'avatarUrl' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: reviews.length + 1,
      avatarUrl: `https://i.pravatar.cc/150?u=new_user_${reviews.length}`,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews([newReview, ...reviews]);
  };

  return (
    <div className="relative min-h-screen bg-background/80">
      {reviewsBg && (
        <Image
          src={reviewsBg.imageUrl}
          alt={reviewsBg.description}
          fill
          className="object-cover -z-10 brightness-[.2]"
          data-ai-hint={reviewsBg.imageHint}
        />
      )}
      <Header />
      <main className="p-4 md:p-8 text-foreground">
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-2 text-white">Customer Reviews</h1>
            <p className="text-center text-muted-foreground mb-8">See what our users are saying about ParkSmart.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-8">
              {reviews.filter((_, i) => i % 2 === 0).map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            <div className="flex flex-col gap-8 md:mt-12">
               {reviews.filter((_, i) => i % 2 !== 0).map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
           <div className="mt-16">
            <ReviewForm onSubmit={handleAddReview} />
          </div>
        </div>
      </main>
    </div>
  );
}
