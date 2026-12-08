import { expect, it } from 'vitest';
import { isNonNullish } from '../src/index.js';

it('isNonNullish(x)', function () {
	// true
	expect(isNonNullish([])).to.be.true;
	expect(isNonNullish([1, 2, 3])).to.be.true;
	expect(isNonNullish([1, 2, '3'])).to.be.true;
	expect(isNonNullish(arguments)).to.be.true;
	expect(isNonNullish(false)).to.be.true;
	expect(isNonNullish(new Object(true))).to.be.true;
	expect(isNonNullish('')).to.be.true;
	expect(isNonNullish('   ')).to.be.true;
	expect(isNonNullish('hello world')).to.be.true;
	expect(isNonNullish(new Object('hello world'))).to.be.true;
	expect(isNonNullish(42)).to.be.true;
	expect(isNonNullish(new Object(42))).to.be.true;
	expect(isNonNullish('42')).to.be.true;
	expect(isNonNullish(-42)).to.be.true;
	expect(isNonNullish(-8)).to.be.true;
	expect(isNonNullish(-3.14)).to.be.true;
	expect(isNonNullish(0)).to.be.true;
	expect(isNonNullish(3.14)).to.be.true;
	expect(isNonNullish(8)).to.be.true;
	expect(isNonNullish(9_007_199_254_740_991n)).to.be.true;
	expect(isNonNullish(new Object(9_007_199_254_740_991n))).to.be.true;
	expect(isNonNullish(Infinity)).to.be.true;
	expect(isNonNullish(Number.NaN)).to.be.true;
	expect(isNonNullish({})).to.be.true;
	expect(isNonNullish({
		a: 'hello',
		b: 'world',
		c: '!',
	})).to.be.true;
	expect(isNonNullish({
		a: 'hello',
		b: 'world',
		c: 1,
	})).to.be.true;
	expect(isNonNullish(globalThis)).to.be.true;
	expect(isNonNullish(class {
		hello() {
			return 'hello world';
		}
	})).to.be.true;
	expect(isNonNullish(new (class {
		hello() {
			return 'hello world';
		}
	})())).to.be.true;
	expect(isNonNullish(/hello/)).to.be.true;
	expect(isNonNullish(new Date())).to.be.true;
	expect(isNonNullish(Date)).to.be.true;
	expect(isNonNullish(() => 0)).to.be.true;
	expect(isNonNullish(async () => 0)).to.be.true;
	expect(isNonNullish((async () => 0)())).to.be.true;
	expect(isNonNullish({ then: () => 0 })).to.be.true;
	expect(isNonNullish(function * () {
		yield 0;
	})).to.be.true;
	expect(isNonNullish((function * () {
		yield 0;
	})())).to.be.true;
	expect(isNonNullish(async function * () {
		yield 0;
	})).to.be.true;
	expect(isNonNullish((async function * () {
		yield 0;
	})())).to.be.true;
	expect(isNonNullish(new Error('error'))).to.be.true;
	expect(isNonNullish(new Promise((resolve) => {
		resolve(0);
	}))).to.be.true;
	expect(isNonNullish(Symbol(0))).to.be.true;

	// false
	expect(isNonNullish(null)).to.be.false;
	expect(isNonNullish(undefined)).to.be.false;
});
