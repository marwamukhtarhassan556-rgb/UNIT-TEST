

import * as chai from "chai";
const expect = chai.expect;
const assert = chai.assert;
const should = chai.should();

import { capitalizeText, createArray, obj1, obj2, CheckPositivity, MathUtils, Mult, obj3 } from "./index.js";

// problem 1
describe("capitalizeText", () => {
  it("return string if input is string", () => {
    const result = capitalizeText("hamada");
    expect(result).to.be.a("string");
  });

  it("capitalize text", () => {
    const result = capitalizeText("hamada");
    expect(result).to.equal("HAMADA");
  });

  it("throw error if input number", () => {
    expect(() => capitalizeText(12)).to.throw(TypeError);
  });

  it("accept one parameter", () => {
    expect(capitalizeText.length).to.equal(1);
  });
});

// problem 2
describe("createArray", () => {
  it("return array", () => {
    const result = createArray(3);
    expect(result).to.be.an("array");
  });

  it("array length 3 and include 1", () => {
    const result = createArray(3);
    result.should.have.lengthOf(3);
    result.should.include(1);
  });

  it("delay 5 seconds", function (done) {
    this.timeout(6000);
    setTimeout(() => {
      const result = createArray(3);
      assert.lengthOf(result, 3);
      done();
    }, 5000);
  });

  it("pending test");
});

// problem 3
describe("object compare", () => {
  it("expect", () => {
    expect(obj1).to.deep.equal(obj2);
  });

  it("should", () => {
    obj1.should.deep.equal(obj2);
  });

  it("assert", () => {
    assert.deepEqual(obj1, obj2);
  });
});

// problem 4
describe("CheckPositivity", () => {
  it("x=4", () => {
    expect(CheckPositivity(4)).to.equal(true);
  });

  it("x=-1", () => {
    CheckPositivity(-1).should.equal(false);
  });

  it("x=0", () => {
    assert.equal(CheckPositivity(0), false);
  });
});

// problem 5
describe("MathUtils", () => {
  it("check functions", () => {
    assert.isFunction(MathUtils.prototype.sum);
    assert.isFunction(MathUtils.sub);
  });

  it("instance check", () => {
    const obj = new MathUtils();
    assert.instanceOf(obj, MathUtils);
  });

  it("two params numbers", () => {
    const obj = new MathUtils();
    assert.typeOf(5, "number");
    assert.typeOf(3, "number");
    assert.equal(obj.sum(5, 3), 8);
  });
});

// problem 6
describe("Mult", () => {
  it("x above zero", () => {
    assert.isAbove(5, 0);
  });

  it("result above zero", () => {
    const r = Mult(5);
    assert.isAbove(r, 0);
  });
});

// problem 7
describe("nested object", () => {
  it("check include", () => {
    assert.deepInclude(obj3.a.b, { x: 1 });
  });
});