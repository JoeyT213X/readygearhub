import { getItems, isAffiliate, outUrl, programIdForItem, type Item } from './data';
import { isNoPpcProgram } from '../data/affiliates';
import { productPhotoFor } from '../data/product-photos';
import { PICK_SETS, type PickSetId } from '../data/conversion-picks';

export type Pick = {
  item: Item;
  href: string;
  program: string;
  photo: NonNullable<ReturnType<typeof productPhotoFor>>;
};

/** Ad-safe, tracked, photographed picks for a set, in the set's order. */
export async function picksFor(set: PickSetId, limit = 6): Promise<Pick[]> {
  const all = await getItems();
  const byId = new Map(all.map((i) => [i.id, i]));
  const out: Pick[] = [];
  for (const id of PICK_SETS[set].ids) {
    if (out.length >= limit) break;
    const item = byId.get(id);
    if (!item || !isAffiliate(item)) continue;
    const program = programIdForItem(item.id) || '';
    if (!program || isNoPpcProgram(program)) continue;
    const photo = productPhotoFor({ id: item.id });
    if (!photo || photo.concept) continue;
    out.push({ item, href: outUrl(item), program, photo });
  }
  return out;
}
