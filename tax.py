def calculate_tax(salary):
    if salary < 50000:
        return salary * 0.02
    elif salary <= 100000:
        return salary * 0.03
    elif salary <= 250000:
        return salary * 0.05
    elif salary <= 500000:
        return salary * 0.07
    else:
        return salary * 0.10

def calculate_NHIFlevy(salary):
    if salary < 20000:
        return 300
    elif salary <= 80000:
        return 500
    elif salary <= 120000:
        return 1200
    elif salary <= 200000:
        return 1800
    elif salary <= 250000:
        return 2500
    elif salary <= 500000:
        return 4500
    elif salary <= 1000000:
        return 7500
    else:
        return 9000

def calculate_NSSFlevy(salary):
    if salary < 100000:
        return 1500
    elif salary <= 500000:
        return 2500
    elif salary <= 1000000:
        return 4500
    else:
        return 8500

def calculate_housinglevy(salary):
    return salary * 0.025

def total_deduction(salary):
    return (
        calculate_tax(salary) +
        calculate_NHIFlevy(salary) +
        calculate_NSSFlevy(salary) +
        calculate_housinglevy(salary)
    )


try:
    salary = float(input("Enter your salary in KSh: "))
    print("\n--- Deduction Summary ---")
    print(f"Tax:              KSh{calculate_tax(salary):,.2f}")
    print(f"NHIF Levy:        KSh{calculate_NHIFlevy(salary):,.2f}")
    print(f"NSSF Levy:        KSh{calculate_NSSFlevy(salary):,.2f}")
    print(f"Housing Levy:     KSh{calculate_housinglevy(salary):,.2f}")
    print(f"-------------------------------")
    print(f"Total Deduction:  KSh{total_deduction(salary):,.2f}")
except ValueError:
    print("Invalid input.")