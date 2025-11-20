class vehicle {
    start() {
        console.log("Vehicle is started");
    }
    stop() {
        console.log("Vehicle is stopped");
    }
}
 

class Bike extends vehicle {
move() {
    console.log("Bike is moving..");
}
start() {
    console.log("Bike is started..");
}
}

class Car extends vehicle{
    move() {
    console.log("Car is moving..");
}
start() {
    console.log("car is started..");
}

}



const bk = new Bike();
bk.start();
bk.move
bk.stop();

const cr = new Car ();
cr.start();
cr.move();
cr.stop();
