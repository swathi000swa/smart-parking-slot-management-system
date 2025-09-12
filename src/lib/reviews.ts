import type { Review } from './types';

export const mockReviews: Review[] = [
  {
    id: 1,
    name: 'Jane Doe',
    avatarUrl: 'https://i.pravatar.cc/150?u=jane_doe',
    rating: 5,
    comment: 'Seamless experience! The app is incredibly easy to use and I found a parking spot in no time. Highly recommend ParkSmart!',
    date: '2024-07-20',
  },
  {
    id: 2,
    name: 'John Smith',
    avatarUrl: 'https://i.pravatar.cc/150?u=john_smith',
    rating: 4,
    comment: 'Great service and very convenient. The payment process was smooth. The only reason for 4 stars is that the lot was a bit crowded.',
    date: '2024-07-19',
  },
  {
    id: 3,
    name: 'Emily Johnson',
    avatarUrl: 'https://i.pravatar.cc/150?u=emily_johnson',
    rating: 5,
    comment: 'I love the real-time availability feature. It saved me so much time. The admin view is also a fantastic tool for management.',
    date: '2024-07-18',
  },
   {
    id: 4,
    name: 'Michael Brown',
    avatarUrl: 'https://i.pravatar.cc/150?u=michael_brown',
    rating: 3,
    comment: 'The app is good, but I had some trouble with the payment once. The support team was helpful, but it was a bit of a hassle.',
    date: '2024-07-17',
  },
];
