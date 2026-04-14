import { FlashCard, ListCard } from '../types';

export function parseJson(raw: string): { cards: FlashCard[]; errors: string[] } {
  const errors: string[] = [];
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch (e: unknown) {
    return { cards: [], errors: [`JSON inválido: ${(e as Error).message}`] };
  }

  const raw_cards: unknown[] = Array.isArray(parsed)
    ? parsed
    : (parsed as { cards?: unknown[] })?.cards ?? [];

  const cards: FlashCard[] = [];

  raw_cards.forEach((item, i) => {
    try {
      const card = item as Record<string, unknown>;
      if (!card.type) throw new Error('Falta el campo "type"');

      if (card.type === 'list') {
        const listCard = card as unknown as ListCard;
        if (!listCard.items && Array.isArray(listCard.back)) {
          listCard.items = listCard.back as string[];
        }
        if (!Array.isArray(listCard.items)) throw new Error('list necesita "items" o "back" como array');
      }

      if (card.type === 'reversed') {
        cards.push({
          id: `${i}_a`,
          type: 'basic',
          front: card.front as string,
          back:  card.back  as string,
        });
        cards.push({
          id: `${i}_b`,
          type: 'basic',
          front: card.back  as string,
          back:  card.front as string,
        });
        return;
      }

      cards.push({
        ...card,
        id: (card.id as string) ?? crypto.randomUUID(),
      } as FlashCard);

    } catch (err: unknown) {
      errors.push(`Carta ${i + 1}: ${(err as Error).message}`);
    }
  });

  return { cards, errors };
}
