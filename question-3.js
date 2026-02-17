/*
What is the Big O notation for Function findStudentById . Explain your reason.
Answer: O(n) - Linear Time Complexity เพราะมีการใช้ for loop ค้นหาสมาชิกภายใน array students
ซึ่ง n คือจำนวนครั้งในการค้นหาขึ้นอยู่กับขนาดของ array ยิ่ง array มีจำนวนสมาชิกมาก เวลาในการค้นหาก็จะยิ่งมากขึ้น

แถม space complexity: O(1) เพราะ ไม่มีการสร้าง array หรือ object ใหม่
*/

/* 
What is the Big O notation for Function findProductPrice. Explain your reason.
Answer: O(log n) เพราะมีการใช้ Binary Search Algorithm ค้นหาสมาชิกภายใน array products ซึ่งการจบลูปในแต่ละครั้งจะลดจำนวนในการค้นหาลงครึ่งนึงเสมอ
แม้ว่า array จะมีสมาชิกเพิ่มมากขึ้นกว่านี้ ก็ใช้เวลาในการค้นหาเพิ่มขึ้นไม่มาก

แถม space complexity: O(1) เพราะ ไม่มีการสร้าง array หรือ object ใหม่ 

*/

/* 
Which function is more efficient and why?
Answer: findProductPrice มีประสิทธิภาพมากกว่ามากๆ เพราะใช้ Binary Search Algorithm ทุกครั้งที่ลูปจบ 1 รอบ จำนวนสมาชิกที่ลูปจะต้องค้นหาจะลดลงครึ่งนึงทำให้เวลาในการค้นหาเร็วกว่า Linear Search Algorithm ใน function findStudentById เป็นอย่างมาก
แต่การใช้ Binary Search Algorithm จะต้องใช้กับ array ที่มีการเรียงลำดับแล้วเท่านั้น


*/
