export const FALLBACK_HOTEL_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80';

export const formatCurrency = (value) => {
  const number = Number(value);
  if (Number.isNaN(number)) return 'Price on request';

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(number);
};

export const getHotelImage = (hotel) => {
  if (hotel?.thumbnail) return hotel.thumbnail;
  if (Array.isArray(hotel?.photos) && hotel.photos[0]) return hotel.photos[0];
  return FALLBACK_HOTEL_IMAGE;
};

export const getHotelGallery = (hotel) => {
  const gallery = [hotel?.thumbnail, ...(Array.isArray(hotel?.photos) ? hotel.photos : [])].filter(Boolean);
  return [...new Set(gallery)].slice(0, 5);
};

export const clampRating = (rating) => {
  const number = Number(rating);
  if (Number.isNaN(number)) return 0;
  return Math.max(0, Math.min(5, number));
};

export const sortHotels = (hotels, sortBy) => {
  const sortable = [...hotels];

  switch (sortBy) {
    case 'price':
      return sortable.sort((a, b) => Number(a.price) - Number(b.price));
    case '-price':
      return sortable.sort((a, b) => Number(b.price) - Number(a.price));
    case '-rating':
      return sortable.sort((a, b) => Number(b.rating) - Number(a.rating));
    case 'name':
      return sortable.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    default:
      return sortable;
  }
};
