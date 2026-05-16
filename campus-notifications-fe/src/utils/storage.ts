export const getMarkedAsViewed = (): string[] => {
  const stored = localStorage.getItem('viewed_notifications');
  return stored ? JSON.parse(stored) : [];
};

export const markAsViewed = (id: string) => {
  const viewed = getMarkedAsViewed();
  if (!viewed.includes(id)) {
    viewed.push(id);
    localStorage.setItem('viewed_notifications', JSON.stringify(viewed));
  }
};
