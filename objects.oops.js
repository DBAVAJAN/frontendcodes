var employee = {

    Employee_id : 131,

    Employee_name: 'Mahesh',

    Emploee_salay: 2000,
   work :function () {
        console.log(employee.Employee_name, "is Working");
    },
   doProject :function () {
        console.log(employee.Employee_id, "is doig project  ");
    }
};
employee.work();
employee.doProject();
class emp {
        constructor(id, name, salary) {
        this.id = id;
        this.name= name;
        this.salary = salary;
        }
    
        work() {
        console.log("Employee is working");
        }
    
        doProject() {
        console.log("Employee is doing project");
    }

}

        const e1 = new emp(1,"Mahesh",20000);
        const e2 = new emp(2, "Rohan", 30000);
        console.log(e1.id);
        console.log(e1.name);
        console.log(e1.salary);
        e1.work();
        e1.doProject();
        console.log(e2.id);
        console.log(e2.name);
        console.log(e2.salary);
        e2.work();
        e2.doProject();