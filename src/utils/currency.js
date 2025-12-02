// Utilitaire pour formater les prix en FCFA
export const formatPrice = (price) => {
  if (!price) return '0 FCFA';
  const amount = parseFloat(price);
  return `${amount.toLocaleString('fr-FR')} FCFA`;
};

export const formatPriceSimple = (price) => {
  if (!price) return '0';
  return parseFloat(price).toLocaleString('fr-FR');
};
