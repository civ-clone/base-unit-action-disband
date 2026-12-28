import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Action from '@civ-clone/core-unit/Action';
import Moved from '@civ-clone/core-unit/Rules/Moved';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

export class Disband extends Action {
  // What the city the unit stands in gets for it, where the ruleset says it gets something.
  private _production: number | null;

  /**
   * `production` is what the city the unit stands in adds to what it's building, for a ruleset where disbanding there
   *  gives something: a client can say so before it's done, and the ruleset's `Moved` rule gives it. Left out, the
   *  action has no such key.
   */
  constructor(
    from: Tile,
    to: Tile,
    unit: Unit,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    production: number | null = null
  ) {
    super(from, to, unit, ruleRegistry);

    this._production = production;

    if (production !== null) {
      this.addKey('production');
    }
  }

  // What the city gets is for this unit, so it isn't known for another.
  forUnit(unit: Unit): Disband {
    return new Disband(this.from(), this.to(), unit, this.ruleRegistry());
  }

  perform() {
    this.unit().destroy();

    this.ruleRegistry().process(Moved, this.unit(), this);
  }

  production(): number | null {
    return this._production;
  }
}

export default Disband;
