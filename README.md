# React + TypeScript + Vite

# Run the code

1. Clone the code from github
2. Open the project in a code editor
3. Run the command 'npm install' in the terminal
4. Run the command 'npm run dev' to start the dev server.

# Assumption

1. Always nearest doctor should be assigned so that the patient can be treated with initial medication if required.
2. All the addresses will be valid and have a latitude and longitude.
3. Only one person visit at a time that is Doctor -> Patient -> Lab -> Doctor. Doctor can not visit two patient at a time.
4. At least one doctor will be always available who is near.
5. The route order is fixed that is Doctor -> Patient -> Lab -> Doctor.
6. All doctors are equally qualified.
7. Time is ignored. Only need to minimize the distance of the travel.

# Questions

1. If we were to release the MVP to Production as requested, what are the limiting factors 
of your solution? What issues do you think the users will run into immediately? 

```
1. The traffic is not considered so the nearest doctor can take much longer that anticipated to reach the patient's home.
2. The distance may also be not accurate.
3. With the current set up we will always get the same result for a given patient location as the availability of doctors is not considered.
4. ETAs can not be determined correctly.
5. Neither the patient nor the doctor can be tracked live.

```

2. Besides drive times, what other factors could be considered to optimize sending the right 
clinician to a patient?

```
1. The doctor should be qualified enough to treat the patient.
2. Patient complexity eg old patient, bed ridden, kid.
3. Patient's past complexities.
4. Appointment conflicts.
5. Preferred clinician eg male or female.
6. clinician cost per visit.
7. Shift timing.
```