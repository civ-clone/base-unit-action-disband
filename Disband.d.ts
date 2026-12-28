import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Action from '@civ-clone/core-unit/Action';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
export declare class Disband extends Action {
  private _production;
  /**
   * `production` is what the city the unit stands in adds to what it's building, for a ruleset where disbanding there
   *  gives something: a client can say so before it's done, and the ruleset's `Moved` rule gives it. Left out, the
   *  action has no such key.
   */
  constructor(
    from: Tile,
    to: Tile,
    unit: Unit,
    ruleRegistry?: RuleRegistry,
    production?: number | null
  );
  forUnit(unit: Unit): Disband;
  perform(): void;
  production(): number | null;
}
export default Disband;
