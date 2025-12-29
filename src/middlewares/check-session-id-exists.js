export async function checkSessionIdExists(req, res) {
  const sessionId = req.headers['session-id'];

  if (!sessionId) {
    return res.writeHead(401).end(JSON.stringify({
      error: 'Não autorizado: session-id não encontrado no cabeçalho.'
    }));
  }
}