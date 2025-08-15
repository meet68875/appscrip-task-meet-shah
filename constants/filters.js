// Static options to mirror your Figma left panel
export const FILTER_SECTIONS = [
  { id: 'customizable', label: 'Customizable', type: 'checkbox' },
  { id: 'idealFor', label: 'Ideal For', options: ['All', 'Men', 'Women', 'Kids'] },
  { id: 'occasion', label: 'Occasion', options: ['All', 'Casual', 'Formal', 'Party'] },
  { id: 'work', label: 'Work', options: ['All', 'Office', 'Outdoor'] },
  { id: 'fabric', label: 'Fabric', options: ['All', 'Cotton', 'Leather', 'Wool'] },
  { id: 'segment', label: 'Segment', options: ['All', 'Premium', 'Budget'] },
  { id: 'suitableFor', label: 'Suitable For', options: ['All', 'Travel', 'Daily Use'] },
  { id: 'rawMaterials', label: 'Raw Materials', options: ['All', 'Recycled', 'Organic'] },
  { id: 'pattern', label: 'Pattern', options: ['All', 'Solid', 'Printed', 'Striped'] },
];

export const SORT_OPTIONS = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name: A → Z', value: 'name-asc' },
  { label: 'Name: Z → A', value: 'name-desc' },
];
