import heavy from './heavy';
import * as utils from './utils';
import { named } from './named';

// Never called. With inline requires, none of the three modules should be
// evaluated just because this module was.
export function useAll() {
  return [heavy(), utils.format(), named];
}
