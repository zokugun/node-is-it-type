import { expect, it } from 'vitest';
import { isNullish } from '../src/index.js';

it('isNullish(x)', function () {
	// true
	expect(isNullish(null)).to.be.true;
	expect(isNullish(undefined)).to.be.true;

	// false
	expect(isNullish([])).to.be.false;
	expect(isNullish([1, 2, 3])).to.be.false;
	expect(isNullish([1, 2, '3'])).to.be.false;
	expect(isNullish(arguments)).to.be.false;
	expect(isNullish(false)).to.be.false;
	expect(isNullish(new Object(true))).to.be.false;
	expect(isNullish('')).to.be.false;
	expect(isNullish('   ')).to.be.false;
	expect(isNullish('hello world')).to.be.false;
	expect(isNullish(new Object('hello world'))).to.be.false;
	expect(isNullish(42)).to.be.false;
	expect(isNullish(new Object(42))).to.be.false;
	expect(isNullish('42')).to.be.false;
	expect(isNullish(-42)).to.be.false;
	expect(isNullish(-8)).to.be.false;
	expect(isNullish(-3.14)).to.be.false;
	expect(isNullish(0)).to.be.false;
	expect(isNullish(3.14)).to.be.false;
	expect(isNullish(8)).to.be.false;
	expect(isNullish(9_007_199_254_740_991n)).to.be.false;
	expect(isNullish(new Object(9_007_199_254_740_991n))).to.be.false;
	expect(isNullish(Infinity)).to.be.false;
	expect(isNullish(Number.NaN)).to.be.false;
	expect(isNullish({})).to.be.false;
	expect(isNullish({
		a: 'hello',
		b: 'world',
		c: '!',
	})).to.be.false;
	expect(isNullish({
		a: 'hello',
		b: 'world',
		c: 1,
	})).to.be.false;
	expect(isNullish(globalThis)).to.be.false;
	expect(isNullish(class {
		hello() {
			return 'hello world';
		}
	})).to.be.false;
	expect(isNullish(new (class {
		hello() {
			return 'hello world';
		}
	})())).to.be.false;
	expect(isNullish(/hello/)).to.be.false;
	expect(isNullish(new Date())).to.be.false;
	expect(isNullish(Date)).to.be.false;
	expect(isNullish(() => 0)).to.be.false;
	expect(isNullish(async () => 0)).to.be.false;
	expect(isNullish((async () => 0)())).to.be.false;
	expect(isNullish({ then: () => 0 })).to.be.false;
	expect(isNullish(function * () {
		yield 0;
	})).to.be.false;
	expect(isNullish((function * () {
		yield 0;
	})())).to.be.false;
	expect(isNullish(async function * () {
		yield 0;
	})).to.be.false;
	expect(isNullish((async function * () {
		yield 0;
	})())).to.be.false;
	expect(isNullish(new Error('error'))).to.be.false;
	expect(isNullish(new Promise((resolve) => {
		resolve(0);
	}))).to.be.false;
	expect(isNullish(Symbol(0))).to.be.false;
});
