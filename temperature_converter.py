def to_celsius(value, unit):
    if unit == "C":
        return value
    elif unit == "F":
        return (value - 32) * 5/9
    elif unit == "K":
        return value - 273.15
    elif unit == "R":
        return (value - 491.67) * 5/9
    elif unit == "Re":
        return value * 5/4


def from_celsius(celsius):
    return {
        "C": celsius,
        "F": (celsius * 9/5) + 32,
        "K": celsius + 273.15,
        "R": (celsius + 273.15) * 9/5,
        "Re": celsius * 4/5
    }


def convert_temperature(value, unit):
    celsius = to_celsius(value, unit)
    return from_celsius(celsius)


if __name__ == "__main__":
    value = float(input("Enter temperature value: "))
    unit = input("Enter unit (C/F/K/R/Re): ")

    result = convert_temperature(value, unit)

    print("\nConverted Temperatures:")
    for k, v in result.items():
        print(f"{k}: {v:.2f}")
