// filterUtils.js
export const filterData = (data, criteria) => {
  return data.filter(item => {
    if (criteria.title) {
      return item.title.toLowerCase().includes(criteria.title.toLowerCase());
    }
    if (criteria.minprice && criteria.maxprice) {
      console.log('two');
      return item.price >= criteria.minprice && item.price <= criteria.maxprice;
    } else if (criteria.minprice) {
      console.log('min');
      return item.price >= criteria.minprice;
    } else if (criteria.maxprice) {
      console.log('max');
      return item.price <= criteria.maxprice;
    }
  });
};
