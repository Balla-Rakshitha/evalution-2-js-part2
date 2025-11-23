//q8 data

let nums = [10, 3, 7, 20, 13, 2];

// q8.1 map
const squares = nums. map(n => n * n);
console.log("Squares:", squares);

// 2 filter
function isprime(n) {
    if (n <= 1 ) return false;
    if (n == 2 ) return true;
    if (n % 2 == 0 ) return false;
    const limit = Math.floor(Math.sqrt(n));
    for (let i = 3; i <= limit; i +=2) {
        if(n % i === 0) return false;
    }
    return true;
    }
    const primes = nums.filter(isprime);
    console.log("primes:", primes);

    //3 reduce
    const sum = nums.reduce(( acc, cur) => acc + cur, 0);
    console.log("sum:", sum);

    //4 sort
    const sortedDesc = [ ...nums].sort((a, b) => b - a);
    console.log("Sorted descending:", sortedDesc);


    // q9 callback
    function displaycar() {
        console.log("vehicle: Car");
        console.log("Type: Two-Wheeler, Purpose: Personal or delivery");
    }
     function displayTruck() {
        console.log("vehicle: Truck");
        console.log("Capacity: Heavy load, Purpose: Good transport");
     }
     function displayBike() {
        console.log("vehicle: Bike");
        console.log("Type: Two-Wheeler, Purpose: Personal or delivery");
    }
    function VehicleInfo(vehicleCategory, callbackFn) {
        console.log("===Vehicle Info Request for:", vehicleCategory, "===");
        if(typeof callbackFn === "function") callbackFn();
        else console.log("callback is not a function");
        console.log("");
    }

    VehicleInfo("car", displayCar);
    VehicleInfo("Truck", displayTruck);
    VehicleInfo("Bike", displayBike);
