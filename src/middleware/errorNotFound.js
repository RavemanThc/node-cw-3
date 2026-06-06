export const errorNotFound = (req, res) => {
  res.status(404).json({ message: 'Router notFound' });
};
