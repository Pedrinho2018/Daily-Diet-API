import http from 'http';
import {routes} from './routes.js';
import {extractQueryParams} from './utils/extract-query-params.js';
import {checkSessionIdExists} from './middlewares/check-session-id-exists.js';

const server = http.createServer(async(req, res) => {
    const {method, url} = req;

    const bufers = [];
    for await (const chunk of req) {
        bufers.push(chunk);
    }
    try {
        req.body = JSON.parse(Buffer.concat(bufers).toString());
    } catch {
        req.body = null;
    }

    const route = routes.find(route => {
        return route.method === method && route.path.test(url);
    });
    if (route) {
        const routeParams = req.url.match(route.path);
        const {query, ...params} = routeParams.groups;
        req.params = params;
        req.query = extractQueryParams(query);
        
        // Protegendo a rota de métricas
        if (route.path.toString().includes('metrics')) {
            const error = await checkSessionIdExists(req, res);
            if (error) return; // Interrompe a execução se não tiver o ID
        }
        
        return route.handler(req, res);
    }
        return res.writeHead(404).end();
} );
 server.listen(3333, () => console.log('Server is running on http://localhost:3333'));