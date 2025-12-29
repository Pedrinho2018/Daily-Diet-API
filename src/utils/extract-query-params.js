export function extractQueryParams(query = "") { // Definimos que o padrão é uma string vazia
  if (!query) {
    return {};
  }

  return query.substr(1).split('&').reduce((queryParams, param) => {
    const [key, value] = param.split('=');

    if (key && value) {
      queryParams[key] = value;
    }
    
    return queryParams;
  }, {});
}