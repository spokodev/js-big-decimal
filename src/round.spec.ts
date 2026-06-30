import big from "./big-decimal";
import { RoundingModes } from "./roundingModes";

const ceil = big.ceil;
const floor = big.floor;
const roundOff = big.round;

describe("round", function () {
  it("should return integer unchanged", function () {
    expect(roundOff(123456)).toBe("123456");
  });

  it("should return float with padded zeros if second argument is non-zero and first is integer", function () {
    expect(roundOff(123456, 2)).toBe("123456.00");
  });
  it("should return float with padded zeros if second argument is non-zero and first is floating", function () {
    expect(roundOff(12345.6, 2)).toBe("12345.60");
  });
  it("should return float with padded zeros if second argument is non-zero and first is floating", function () {
    expect(roundOff("044909.987", 5)).toBe("044909.98700");
  });
  it("should return float rounded appropriately if second argument is non-zero and first is floating", function () {
    expect(roundOff("96227983951.7293581", 5)).toBe("96227983951.72936");
  });
  it("should round(87.45, -1) = 90", function () {
    expect(roundOff("87.45", -1)).toBe("90");
  });
  it("should round(84.45, -1) = 80", function () {
    expect(roundOff("84.45", -1)).toBe("80");
  });
  it("should round(87.45, -2) = 100", function () {
    expect(roundOff("87.45", -2)).toBe("100");
  });
  it("should round(87.45, -3) = 0", function () {
    expect(roundOff("87.45", -3)).toBe("0");
  });
  it("should round(87, -1) = 90", function () {
    expect(roundOff("87", -1)).toBe("90");
  });
  it("should round(82, -1) = 80", function () {
    expect(roundOff("82", -1)).toBe("80");
  });
  it("should round('1e-8',10) = 0.00000001", function () {
    expect(roundOff(0.00000001, 10)).toBe("0.0000000100");
  });
  it("should round small negative to zero", function () {
    expect(roundOff(-0.00000001, 0)).toBe("0");
  });
  it("should round small negative to zero", function () {
    expect(roundOff(-0.00000001, 2)).toBe("0.00");
  });
  it("should handle small -ve values", function () {
    expect(roundOff(-0.1234, 2)).toBe("-0.12");
  });
  it("should handle small -ve values", function () {
    expect(roundOff(-0.0000000000001234, 14)).toBe("-0.00000000000012");
  });

  describe("test rounding mode UP", function () {
    it("should round(5.5, 0, UP) = 6", function () {
      expect(roundOff("5.5", 0, RoundingModes.UP)).toBe("6");
    });
    it("should round(2.6, 0, UP) = 3", function () {
      expect(roundOff("2.6", 0, RoundingModes.UP)).toBe("3");
    });
    it("should round(1.1, 0, UP) = 2", function () {
      expect(roundOff("1.1", 0, RoundingModes.UP)).toBe("2");
    });
    it("should round(1.0, 0, UP) = 1", function () {
      expect(roundOff("1.0", 0, RoundingModes.UP)).toBe("1");
    });
    it("should round(1, 0, UP) = 1", function () {
      expect(roundOff("1", 0, RoundingModes.UP)).toBe("1");
    });
    it("should round(-1.0, 0, UP) = -1", function () {
      expect(roundOff("-1.0", 0, RoundingModes.UP)).toBe("-1");
    });
    it("should round(-1.1, 0, UP) = -2", function () {
      expect(roundOff("-1.1", 0, RoundingModes.UP)).toBe("-2");
    });
    it("should round(-1.6, 0, UP) = -2", function () {
      expect(roundOff("-1.6", 0, RoundingModes.UP)).toBe("-2");
    });
    it("should round(-2.5, 0, UP) = -3", function () {
      expect(roundOff("-2.5", 0, RoundingModes.UP)).toBe("-3");
    });
  });

  describe("test rounding mode DOWN", function () {
    it("should round(5.5, 0, DOWN) = 5", function () {
      expect(roundOff("5.5", 0, RoundingModes.DOWN)).toBe("5");
    });
    it("should round(2.6, 0, DOWN) = 2", function () {
      expect(roundOff("2.6", 0, RoundingModes.DOWN)).toBe("2");
    });
    it("should round(1.1, 0, DOWN) = 1", function () {
      expect(roundOff("1.1", 0, RoundingModes.DOWN)).toBe("1");
    });
    it("should round(1.0, 0, DOWN) = 1", function () {
      expect(roundOff("1.0", 0, RoundingModes.DOWN)).toBe("1");
    });
    it("should round(1, 0, DOWN) = 1", function () {
      expect(roundOff("1", 0, RoundingModes.DOWN)).toBe("1");
    });
    it("should round(-1.0, 0, DOWN) = -1", function () {
      expect(roundOff("-1.0", 0, RoundingModes.DOWN)).toBe("-1");
    });
    it("should round(-1.1, 0, DOWN) = -1", function () {
      expect(roundOff("-1.1", 0, RoundingModes.DOWN)).toBe("-1");
    });
    it("should round(-1.6, 0, DOWN) = -1", function () {
      expect(roundOff("-1.6", 0, RoundingModes.DOWN)).toBe("-1");
    });
    it("should round(-2.5, 0, DOWN) = -2", function () {
      expect(roundOff("-2.5", 0, RoundingModes.DOWN)).toBe("-2");
    });
  });

  describe("test rounding mode CEILING", function () {
    it("should round(5.5, 0, CEILING) = 6", function () {
      expect(roundOff("5.5", 0, RoundingModes.CEILING)).toBe("6");
    });
    it("should round(2.6, 0, CEILING) = 3", function () {
      expect(roundOff("2.6", 0, RoundingModes.CEILING)).toBe("3");
    });
    it("should round(1.1, 0, CEILING) = 2", function () {
      expect(roundOff("1.1", 0, RoundingModes.CEILING)).toBe("2");
    });
    it("should round(1.0, 0, CEILING) = 1", function () {
      expect(roundOff("1.0", 0, RoundingModes.CEILING)).toBe("1");
    });
    it("should round(1, 0, CEILING) = 1", function () {
      expect(roundOff("1", 0, RoundingModes.CEILING)).toBe("1");
    });
    it("should round(-1.0, 0, CEILING) = -1", function () {
      expect(roundOff("-1.0", 0, RoundingModes.CEILING)).toBe("-1");
    });
    it("should round(-1.1, 0, CEILING) = -1", function () {
      expect(roundOff("-1.1", 0, RoundingModes.CEILING)).toBe("-1");
    });
    it("should round(-1.6, 0, CEILING) = -1", function () {
      expect(roundOff("-1.6", 0, RoundingModes.CEILING)).toBe("-1");
    });
    it("should round(-2.5, 0, CEILING) = -2", function () {
      expect(roundOff("-2.5", 0, RoundingModes.CEILING)).toBe("-2");
    });
  });

  describe("test rounding mode FLOOR", function () {
    it("should round(5.5, 0, FLOOR) = 5", function () {
      expect(roundOff("5.5", 0, RoundingModes.FLOOR)).toBe("5");
    });
    it("should round(2.6, 0, FLOOR) = 2", function () {
      expect(roundOff("2.6", 0, RoundingModes.FLOOR)).toBe("2");
    });
    it("should round(1.1, 0, FLOOR) = 1", function () {
      expect(roundOff("1.1", 0, RoundingModes.FLOOR)).toBe("1");
    });
    it("should round(1.0, 0, FLOOR) = 1", function () {
      expect(roundOff("1.0", 0, RoundingModes.FLOOR)).toBe("1");
    });
    it("should round(1, 0, FLOOR) = 1", function () {
      expect(roundOff("1", 0, RoundingModes.FLOOR)).toBe("1");
    });
    it("should round(-1.0, 0, FLOOR) = -1", function () {
      expect(roundOff("-1.0", 0, RoundingModes.FLOOR)).toBe("-1");
    });
    it("should round(-1.1, 0, FLOOR) = -2", function () {
      expect(roundOff("-1.1", 0, RoundingModes.FLOOR)).toBe("-2");
    });
    it("should round(-1.6, 0, FLOOR) = -2", function () {
      expect(roundOff("-1.6", 0, RoundingModes.FLOOR)).toBe("-2");
    });
    it("should round(-2.5, 0, FLOOR) = -3", function () {
      expect(roundOff("-2.5", 0, RoundingModes.FLOOR)).toBe("-3");
    });
  });

  describe("test rounding mode HALF_UP", function () {
    it("should round(5.5, 0, HALF_UP) = 6", function () {
      expect(roundOff("5.5", 0, RoundingModes.HALF_UP)).toBe("6");
    });
    it("should round(6.5, 0, HALF_UP) = 7", function () {
      expect(roundOff("6.5", 0, RoundingModes.HALF_UP)).toBe("7");
    });
    it("should round(2.6, 0, HALF_UP) = 3", function () {
      expect(roundOff("2.6", 0, RoundingModes.HALF_UP)).toBe("3");
    });
    it("should round(1.1, 0, HALF_UP) = 1", function () {
      expect(roundOff("1.1", 0, RoundingModes.HALF_UP)).toBe("1");
    });
    it("should round(1.0, 0, HALF_UP) = 1", function () {
      expect(roundOff("1.0", 0, RoundingModes.HALF_UP)).toBe("1");
    });
    it("should round(1, 0, HALF_UP) = 1", function () {
      expect(roundOff("1", 0, RoundingModes.HALF_UP)).toBe("1");
    });
    it("should round(-1.0, 0, HALF_UP) = -1", function () {
      expect(roundOff("-1.0", 0, RoundingModes.HALF_UP)).toBe("-1");
    });
    it("should round(-1.1, 0, HALF_UP) = -1", function () {
      expect(roundOff("-1.1", 0, RoundingModes.HALF_UP)).toBe("-1");
    });
    it("should round(-1.6, 0, HALF_UP) = -2", function () {
      expect(roundOff("-1.6", 0, RoundingModes.HALF_UP)).toBe("-2");
    });
    it("should round(-2.5, 0, HALF_UP) = -3", function () {
      expect(roundOff("-2.5", 0, RoundingModes.HALF_UP)).toBe("-3");
    });
    it("should round(-3.5, 0, HALF_UP) = -4", function () {
      expect(roundOff("-3.5", 0, RoundingModes.HALF_UP)).toBe("-4");
    });
    it("should round(-597.998, 2, HALF_UP) = -598.00", function () {
      expect(roundOff("-597.998", 2, RoundingModes.HALF_UP)).toBe("-598.00");
    });
  });

  describe("test rounding mode HALF_DOWN", function () {
    it("should round(5.5, 0, HALF_DOWN) = 5", function () {
      expect(roundOff("5.5", 0, RoundingModes.HALF_DOWN)).toBe("5");
    });
    it("should round(6.5, 0, HALF_DOWN) = 6", function () {
      expect(roundOff("6.5", 0, RoundingModes.HALF_DOWN)).toBe("6");
    });
    it("should round(2.6, 0, HALF_DOWN) = 3", function () {
      expect(roundOff("2.6", 0, RoundingModes.HALF_DOWN)).toBe("3");
    });
    it("should round(1.1, 0, HALF_DOWN) = 1", function () {
      expect(roundOff("1.1", 0, RoundingModes.HALF_DOWN)).toBe("1");
    });
    it("should round(1.0, 0, HALF_DOWN) = 1", function () {
      expect(roundOff("1.0", 0, RoundingModes.HALF_DOWN)).toBe("1");
    });
    it("should round(1, 0, HALF_DOWN) = 1", function () {
      expect(roundOff("1", 0, RoundingModes.HALF_DOWN)).toBe("1");
    });
    it("should round(-1.0, 0, HALF_DOWN) = -1", function () {
      expect(roundOff("-1.0", 0, RoundingModes.HALF_DOWN)).toBe("-1");
    });
    it("should round(-1.1, 0, HALF_DOWN) = -1", function () {
      expect(roundOff("-1.1", 0, RoundingModes.HALF_DOWN)).toBe("-1");
    });
    it("should round(-1.6, 0, HALF_DOWN) = -2", function () {
      expect(roundOff("-1.6", 0, RoundingModes.HALF_DOWN)).toBe("-2");
    });
    it("should round(-2.5, 0, HALF_DOWN) = -2", function () {
      expect(roundOff("-2.5", 0, RoundingModes.HALF_DOWN)).toBe("-2");
    });
    it("should round(-3.5, 0, HALF_DOWN) = -3", function () {
      expect(roundOff("-3.5", 0, RoundingModes.HALF_DOWN)).toBe("-3");
    });
  });

  describe("test rounding mode HALF_EVEN - default", function () {
    it("should round(5.5, 0) = 6", function () {
      expect(roundOff("5.5", 0)).toBe("6");
    });
    it("should round(6.5, 0) = 6", function () {
      expect(roundOff("6.5", 0)).toBe("6");
    });
    it("should round(2.6, 0) = 3", function () {
      expect(roundOff("2.6", 0)).toBe("3");
    });
    it("should round(1.1, 0) = 1", function () {
      expect(roundOff("1.1", 0)).toBe("1");
    });
    it("should round(1.0, 0) = 1", function () {
      expect(roundOff("1.0", 0)).toBe("1");
    });
    it("should round(1, 0) = 1", function () {
      expect(roundOff("1", 0)).toBe("1");
    });
    it("should round(-1.0, 0) = -1", function () {
      expect(roundOff("-1.0", 0)).toBe("-1");
    });
    it("should round(-1.1, 0) = -1", function () {
      expect(roundOff("-1.1", 0)).toBe("-1");
    });
    it("should round(-1.6, 0) = -2", function () {
      expect(roundOff("-1.6", 0)).toBe("-2");
    });
    it("should round(-2.5, 0) = -2", function () {
      expect(roundOff("-2.5", 0)).toBe("-2");
    });
    it("should round(-3.5, 0) = -4", function () {
      expect(roundOff("-3.5", 0)).toBe("-4");
    });
  });

  // Directed rounding modes with negative precision (round to tens, hundreds, thousands).
  // Expected values produced by Python decimal.Decimal(v).quantize(Decimal('1e'+(-n)), rounding=<mode>).
  describe("negative precision with directed rounding modes", function () {
    it("should round(5, -1, UP) = 10", function () {
      expect(roundOff("5", -1, RoundingModes.UP)).toBe("10");
    });
    it("should round(5, -1, CEILING) = 10", function () {
      expect(roundOff("5", -1, RoundingModes.CEILING)).toBe("10");
    });
    it("should round(5, -1, FLOOR) = 0", function () {
      expect(roundOff("5", -1, RoundingModes.FLOOR)).toBe("0");
    });
    it("should round(5, -1, DOWN) = 0", function () {
      expect(roundOff("5", -1, RoundingModes.DOWN)).toBe("0");
    });
    it("should round(95, -2, HALF_UP) = 100", function () {
      expect(roundOff("95", -2, RoundingModes.HALF_UP)).toBe("100");
    });
    it("should round(44, -2, UP) = 100", function () {
      expect(roundOff("44", -2, RoundingModes.UP)).toBe("100");
    });
    it("should round(44, -2, CEILING) = 100", function () {
      expect(roundOff("44", -2, RoundingModes.CEILING)).toBe("100");
    });
    it("should round(9324, -1, CEILING) = 9330", function () {
      expect(roundOff("9324", -1, RoundingModes.CEILING)).toBe("9330");
    });
    it("should round(9324, -1, FLOOR) = 9320", function () {
      expect(roundOff("9324", -1, RoundingModes.FLOOR)).toBe("9320");
    });
    it("should round(61739, -4, FLOOR) = 60000", function () {
      expect(roundOff("61739", -4, RoundingModes.FLOOR)).toBe("60000");
    });
    it("should round(61739, -4, CEILING) = 70000", function () {
      expect(roundOff("61739", -4, RoundingModes.CEILING)).toBe("70000");
    });
    it("should round(250, -2, HALF_UP) = 300", function () {
      expect(roundOff("250", -2, RoundingModes.HALF_UP)).toBe("300");
    });
    it("should round(250, -2, HALF_DOWN) = 200", function () {
      expect(roundOff("250", -2, RoundingModes.HALF_DOWN)).toBe("200");
    });

    // negative values: directed modes must round in the correct direction
    it("should round(-5, -1, UP) = -10", function () {
      expect(roundOff("-5", -1, RoundingModes.UP)).toBe("-10");
    });
    it("should round(-5, -1, CEILING) = 0", function () {
      expect(roundOff("-5", -1, RoundingModes.CEILING)).toBe("0");
    });
    it("should round(-5, -1, FLOOR) = -10", function () {
      expect(roundOff("-5", -1, RoundingModes.FLOOR)).toBe("-10");
    });
    it("should round(-5, -1, DOWN) = 0", function () {
      expect(roundOff("-5", -1, RoundingModes.DOWN)).toBe("0");
    });
    it("should round(-44, -2, FLOOR) = -100", function () {
      expect(roundOff("-44", -2, RoundingModes.FLOOR)).toBe("-100");
    });
    it("should round(-44, -2, CEILING) = 0", function () {
      expect(roundOff("-44", -2, RoundingModes.CEILING)).toBe("0");
    });
    it("should round(-9324, -1, CEILING) = -9320", function () {
      expect(roundOff("-9324", -1, RoundingModes.CEILING)).toBe("-9320");
    });
    it("should round(-29146074, -3, CEILING) = -29146000", function () {
      expect(roundOff("-29146074", -3, RoundingModes.CEILING)).toBe("-29146000");
    });
    it("should round(-29146074, -3, FLOOR) = -29147000", function () {
      expect(roundOff("-29146074", -3, RoundingModes.FLOOR)).toBe("-29147000");
    });
    it("should round(-61739, -4, FLOOR) = -70000", function () {
      expect(roundOff("-61739", -4, RoundingModes.FLOOR)).toBe("-70000");
    });
    it("should round(-61739, -4, CEILING) = -60000", function () {
      expect(roundOff("-61739", -4, RoundingModes.CEILING)).toBe("-60000");
    });
    it("should round(-250, -2, HALF_UP) = -300", function () {
      expect(roundOff("-250", -2, RoundingModes.HALF_UP)).toBe("-300");
    });
  });

  it("should ceil(0) = 0", function () {
    expect(ceil(0)).toBe("0");
  });
  it("should floor(0) = 0", function () {
    expect(floor(0)).toBe("0");
  });

  it("should ceil(0.00001341) = 1", function () {
    expect(ceil("0.00001341")).toBe("1");
  });
  it("should floor('0.00001341') = 0", function () {
    expect(floor("0.00001341")).toBe("0");
  });
  it("should floor(0.00001341) = 0", function () {
    expect(floor(0.00001341)).toBe("0");
  });

  it("should ceil(13) = 13", function () {
    expect(ceil(13)).toBe("13");
  });
  it("should floor(13) = 13", function () {
    expect(floor(13)).toBe("13");
  });
  it("should ceil(13.3) = 14", function () {
    expect(ceil(13.3)).toBe("14");
  });
  it("should floor(13.3) = 13", function () {
    expect(floor(13.3)).toBe("13");
  });
  it("should ceil(13.8) = 14", function () {
    expect(ceil(13.8)).toBe("14");
  });
  it("should floor(13.8) = 13", function () {
    expect(floor(13.8)).toBe("13");
  });
  it("should ceil(-13.3) = -13", function () {
    expect(ceil(-13.3)).toBe("-13");
  });
  it("should floor(-13.3) = -14", function () {
    expect(floor(-13.3)).toBe("-14");
  });
  it("should ceil(-13.8) = -13", function () {
    expect(ceil(-13.8)).toBe("-13");
  });
  it("should floor(-13.8) = -14", function () {
    expect(floor(-13.8)).toBe("-14");
  });
});
