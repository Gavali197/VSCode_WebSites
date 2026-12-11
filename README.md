# ==================================

class Employee(ABC):

    company_name = "Tech Solutions"

    def __init__(self, emp_id, name, department):
        self.emp_id = emp_id
        self.name = name
        self.department = department

    @abstractmethod
    def calculate_salary(self):
        pass

    @abstractmethod
    def display_details(self):
        pass

    def company_policy(self):
        print("All employees must follow company policies.")

    @classmethod
    def change_company(cls, new_name):
        cls.company_name = new_name
        print("Company name changed to:", cls.company_name)

    @staticmethod
    def validate_salary(salary):
        return salary > 0


# ==================================
# PART 2: FULL TIME EMPLOYEE
# ==================================

class FullTimeEmployee(Employee):

    def __init__(self, emp_id, name, department,
                 basic_salary, bonus):

        super().__init__(emp_id, name, department)

        self.basic_salary = basic_salary
        self.bonus = bonus

    def calculate_salary(self):

        if not Employee.validate_salary(self.basic_salary):
            return 0

        salary = self.basic_salary + self.bonus
        return salary

    def display_details(self):

        print("\n--- Full Time Employee ---")
        print("Employee ID:", self.emp_id)
        print("Name:", self.name)
        print("Department:", self.department)
        print("Basic Salary:", self.basic_salary)
        print("Bonus:", self.bonus)
        print("Total Salary:", self.calculate_salary())


# ==================================
# PART 3: PART TIME EMPLOYEE
# ==================================

class PartTimeEmployee(Employee):

    def __init__(self, emp_id, name, department,
                 hours_worked, hourly_rate):

        super().__init__(emp_id, name, department)

        self.hours_worked = hours_worked
        self.hourly_rate = hourly_rate

    def calculate_salary(self):

        if self.hours_worked < 0 or self.hourly_rate <= 0:
            return 0

        salary = self.hours_worked * self.hourly_rate
        return salary

    def display_details(self):

        print("\n--- Part Time Employee ---")
        print("Employee ID:", self.emp_id)
        print("Name:", self.name)
        print("Department:", self.department)
        print("Hours Worked:", self.hours_worked)
        print("Hourly Rate:", self.hourly_rate)
        print("Total Salary:", self.calculate_salary())


# ==================================
# PART 4: CONTRACT EMPLOYEE
# ==================================

class ContractEmployee(Employee):

    def __init__(self, emp_id, name, department,
                 contract_amount, tax_percentage):

        super().__init__(emp_id, name, department)

        self.contract_amount = contract_amount
        self.tax_percentage = tax_percentage

    def calculate_salary(self):

        if self.contract_amount <= 0:
            return 0

        if not 0 <= self.tax_percentage <= 100:
            return 0

        tax = self.contract_amount * self.tax_percentage / 100

        salary = self.contract_amount - tax

        return salary

    def display_details(self):

        tax = self.contract_amount * self.tax_percentage / 100

        print("\n--- Contract Employee ---")
        print("Employee ID:", self.emp_id)
        print("Name:", self.name)
        print("Department:", self.department)
        print("Contract Amount:", self.contract_amount)
        print("Tax:", tax)
        print("Total Salary:", self.calculate_salary())


# ==================================
# PART 5: ENCAPSULATION
# ==================================

class EmployeeDatabase:

    def __init__(self):
        self.__employees = []

    def add_employee(self, emp):

        if self.find_employee(emp.emp_id):
            print("Employee ID already exists!")
            return

        self.__employees.append(emp)
        print("Employee added successfully!")

    def remove_employee(self, emp_id):

        for emp in self.__employees:

            if emp.emp_id == emp_id:
                self.__employees.remove(emp)
                print("Employee removed successfully!")
                return

        print("Employee not found!")

    def find_employee(self, emp_id):

        for emp in self.__employees:

            if emp.emp_id == emp_id:
                return emp

        return None

    def show_all_employees(self):

        if not self.__employees:
            print("No employees found!")
            return

        for emp in self.__employees:
            emp.display_details()








