import { Database } from './database.js';
import { randomUUID } from 'node:crypto';
import { buildRoutePath } from './utils/build-route-path.js';

const database = new Database();

export const routes = [
  // 1. Criar Refeição
  {
    method: 'POST',
    path: buildRoutePath('/meals'),
    handler: (req, res) => {
      const { name, description, is_diet } = req.body;

      if (!name || is_diet === undefined) {
          return res.writeHead(400).end(JSON.stringify({ error: 'Campos obrigatórios faltando' }));
      }

      const meal = {
        id: randomUUID(),
        name,
        description,
        is_diet, 
        date: new Date(),
        updated_at: new Date(),
      };

      database.insert('meals', meal);

      return res.writeHead(201).end();
    }
  },

  // 2. Listar todas as refeições
  {
    method: 'GET',
    path: buildRoutePath('/meals'),
    handler: (req, res) => {
      const { search } = req.query;

      const meals = database.select('meals', search ? {
        name: search,
      } : null);

      return res.end(JSON.stringify(meals));
    }
  },

  // 3. Obter uma refeição específica pelo ID
  {
    method: 'GET',
    path: buildRoutePath('/meals/:id'),
    handler: (req, res) => {
      const { id } = req.params;
      
      const allMeals = database.select('meals', null);
      const foundMeal = allMeals.find(row => row.id === id);

      if (!foundMeal) {
        return res.writeHead(404).end(JSON.stringify({ message: 'Refeição não encontrada' }));
      }

      return res.end(JSON.stringify(foundMeal));
    }
  },

  // 4. ROTA DE MÉTRICAS
  {
    method: 'GET',
    path: buildRoutePath('/metrics'),
    handler: (req, res) => {
      const meals = database.select('meals', null);

      const totalMeals = meals.length;
      const totalDiet = meals.filter(meal => meal.is_diet === true).length;
      const totalOffDiet = meals.filter(meal => meal.is_diet === false).length;

      let bestSequence = 0;
      let currentSequence = 0;

      // Ordenação para garantir o cálculo correto da streak
      const sortedMeals = [...meals].sort((a, b) => new Date(a.date) - new Date(b.date));

      sortedMeals.forEach(meal => {
        if (meal.is_diet) {
          currentSequence += 1;
        } else {
          currentSequence = 0;
        }

        if (currentSequence > bestSequence) {
          bestSequence = currentSequence;
        }
      });

      const metrics = {
        total_meals: totalMeals,
        total_on_diet: totalDiet,
        total_off_diet: totalOffDiet,
        best_sequence: bestSequence
      };

      return res.end(JSON.stringify(metrics));
    }
  },

  // 5. Atualizar Refeição
  {
    method: 'PUT',
    path: buildRoutePath('/meals/:id'),
    handler: (req, res) => {
      const { id } = req.params;
      const { name, description, is_diet } = req.body;

      database.update('meals', id, {
        name,
        description,
        is_diet,
        updated_at: new Date()
      });

      return res.writeHead(204).end();
    }
  },

  // 6. Deletar Refeição
  {
    method: 'DELETE',
    path: buildRoutePath('/meals/:id'),
    handler: (req, res) => {
      const { id } = req.params;
      database.delete('meals', id);
      return res.writeHead(204).end();
    }
  }
];