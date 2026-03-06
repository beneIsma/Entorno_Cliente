#  Ejercicios --- ###  Ejercicio  1:  Sistema  de  gestión  de  empleados  (Prototipos) Crearemos  un  sistema  de  gestión  de  empleados  que  permitirá  añadir,  buscar,  modificar  y  calcular  información  general. 1.  Crea  una  función  llamada  Employee  cuyo  constructor  tiene  los  siguientes  atributos. -  id -  nombre -  salario -  activo  (por  defecto  es  true) -  departamento 2.  Métodos  del  prototipo.  Agregue  los  siguientes  métodos. -  aumentarSalario(porcentaje)  =>  Aumenta  el  salario  del  empleado  en  cuestión  x%  (recibido  como  parámetro)  y  muestra  en  consola  si  el  salario  se  cambió  correctamente. -  mostrarEmpleado()  =>  muestra  en  consola  con  la  siguiente  estructura:  {nombre}  tiene  un  salario  de  x€  (Si  quieres  añadir  algún  valor  más). -  desactivar()  =>  desactiva  (cambia  a  false)  el  valor  de  active  y  muestra  por  consola:  {nombre}  está  ahora  desactivado. -  topSalary()  =>  encuentra  el  empleado  con  salario  alto  (nvl  intermedio-avanzado.  Intentadlo,  pero  no  pasa  nada  si  no  sale  (por  ahora)). Todos  los  empleados  que  creéis  se  tienen  que  añadir  en  un  array  empleados. --- 
Ejercicio  2:  Sistema  de  cursos  online Ahora  vamos  a  trabajar  con  clases,  con  alumnos  que  se  matriculan  y  cursos  que  registran  el  progreso. 1.  Clase  =>  Curso -  Crearemos  la  instancia  de  un  curso.  Los  atributos  presentes  en  esta  clase  son:
-  id
-  titulo
-  estudiantes  (array  vacío)
-  completado  (booleano  que  por  defecto  será  false) -  Los  métodos  de  esta  clase  son:
-  addEstudiante(Estudiante)  =>  añade  un  estudiante  si  no  está  matriculado.
-  marcarCompleto()  =>  marca  el  curso  como  completo  (completado  =  true).
-  mostrarInfo()  =>  imprime  por  consola  el  título  y  el  número  de  estudiantes  inscritos  en  el  curso.
-  mediaEstudiantes()  =>  devuelve  la  media  de  los  alumnos  inscritos  utilizando  reduce. 2.  Clase  =>  Estudiante -  Cada  estudiante  debe  de  tener  los  siguientes  atributos:
-  id
-  nombre
-  nota  (valor  numérico  del  1  al  10). -  Los  métodos  de  esta  clase  son:
-  estaAprobado()  =>  retorna  verdadero  o  falso  si  la  nota  es  >=  5.
-  info()  =>  muestra  la  información  de  un  estudiante. ---

9:40




Todos
