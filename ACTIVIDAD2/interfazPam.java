package ACTIVIDAD2;
import java.util.Scanner;

public class interfazPam{

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        inicioPam pam = new inicioPam();

        int opcion;

        do {

            System.out.println("=== MENU ===");
            System.out.println("1. Reglamento");
            System.out.println("2. Lineamientos de Classroom");
            System.out.println("3. Fechas de parciales");
            System.out.println("4. Porcentajes por parcial");
            System.out.println("0. Salir");
            System.out.println("Selecciona una opcion:");

            opcion = sc.nextInt();

            switch (opcion) {

                case 1: 

                    System.out.println(pam.ReglamentoPOO());

                    break;

                case 2:

                    System.out.println(pam.LineamientosClassroom());

                    break;

                case 3:

                    System.out.println(pam.FechasdeParciales());

                    break;

                case 4:

                    System.out.println(pam.PorcentajesporParcial());

                    break;

                case 0:

                    System.out.println("Saliendo del programa...");

                    break;

                default:

                    System.out.println("Opcion invalida");
            }

        } while (opcion != 0);

        sc.close();
    }
}