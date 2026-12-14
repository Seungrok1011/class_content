import java.util.ArrayList;
import java.util.List;

class Car {
    private List<String> carList = null;

    public Car() {
        carList = new ArrayList<String>();
    }

    // 자동차 종류를 무작위로 선택
    public String getCar() {
        String carName = null;

        switch ((int) (Math.random() * 3)) {
            case 0:
                carName = "SM5";
                break;
            case 1:
                carName = "매그너스";
                break;
            case 2:
                carName = "카렌스";
                break;
        }

        return carName;
    }

    // 자동차 구매
    public synchronized String pop() throws InterruptedException {

        while (carList.size() == 0) {
            System.out.println("차가 없어요. 생산할 때까지 기다리세요.");
            this.wait();
        }

        String carName = carList.remove(carList.size() - 1);

        System.out.println("손님이 차를 사갔습니다. 구입한 차 이름은 => " 
                + carName);

        return carName;
    }

    // 자동차 생산
    public synchronized void push(String car) {

        carList.add(car);

        System.out.println("차가 만들어졌습니다. 차 이름은 => " 
                + car);

        this.notifyAll();
    }
}

// 생산자 스레드
class Producer implements Runnable {
    private Car car;

    public Producer(Car car) {
        this.car = car;
    }

    @Override
    public void run() {
        String carName = null;

        for (int i = 0; i < 20; i++) {
            carName = car.getCar();
            car.push(carName);

            try {
                Thread.sleep((int) (Math.random() * 200));
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;
            }
        }
    }
}

// 소비자 스레드
class Customer implements Runnable {
    private Car car;

    public Customer(Car car) {
        this.car = car;
    }

    @Override
    public void run() {

        for (int i = 0; i < 20; i++) {
            try {
                car.pop();
                Thread.sleep((int) (Math.random() * 200));
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;
            }
        }
    }
}

// 메인 클래스
public class 스레드비공정성문제해결 {
    public static void main(String[] args) {

        Car c = new Car();

        Producer producer = new Producer(c);
        Thread tProducer = new Thread(producer);

        Customer customer = new Customer(c);
        Thread tCustomer = new Thread(customer);

        tProducer.start();
        tCustomer.start();
    }
}