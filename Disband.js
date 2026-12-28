"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Disband = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Action_1 = require("@civ-clone/core-unit/Action");
const Moved_1 = require("@civ-clone/core-unit/Rules/Moved");
class Disband extends Action_1.default {
    /**
     * `production` is what the city the unit stands in adds to what it's building, for a ruleset where disbanding there
     *  gives something: a client can say so before it's done, and the ruleset's `Moved` rule gives it. Left out, the
     *  action has no such key.
     */
    constructor(from, to, unit, ruleRegistry = RuleRegistry_1.instance, production = null) {
        super(from, to, unit, ruleRegistry);
        this._production = production;
        if (production !== null) {
            this.addKey('production');
        }
    }
    // What the city gets is for this unit, so it isn't known for another.
    forUnit(unit) {
        return new Disband(this.from(), this.to(), unit, this.ruleRegistry());
    }
    perform() {
        this.unit().destroy();
        this.ruleRegistry().process(Moved_1.default, this.unit(), this);
    }
    production() {
        return this._production;
    }
}
exports.Disband = Disband;
exports.default = Disband;
//# sourceMappingURL=Disband.js.map