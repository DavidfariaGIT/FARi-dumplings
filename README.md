# FARi-dumplings

FARI-dumplings is website project i built to keep track of the best food me and my girlfriend have had in different cities. This cite can be used for recommendations or a simple way to keep track of our favourite places. 

FARI-dumplings is built with the tech stack: React, NodeJS, Express, SQLite, Tailwind, GSAP

Bcrypt, ValidatorJs for validation 

frontend is lives in client and backend in server:

<img width="217" height="479" alt="Screenshot 2026-12-17 at 7 03 00 PM" src="https://github.com/user-attachments/assets/b43a5cf8-23f4-422a-8c98-5cce7675aa2f" />


**Routing**

React Router and AuthContext provider is used for all routing and context on the Frontend

<img width="380" height="208" alt="Screenshot 2026-12-17 at 7 04 34 PM" src="https://github.com/user-attachments/assets/5103f5c0-cdb3-4cff-8a2a-b5f5e17eb168" />

<img width="301" height="197" alt="Screenshot 2026-12-17 at 7 12 25 PM" src="https://github.com/user-attachments/assets/137e8480-c636-4bb1-9bc6-a8ec205797c2" />

router wraps all the different paths in an outlet, with a dynamic path for the restaurant detail page which uses the path name to fetch the correct info for each restaurant. The footer is then rendered on each page.

<img width="379" height="627" alt="Screenshot 2026-12-17 at 7 06 18 PM" src="https://github.com/user-attachments/assets/8e866bb8-2a0a-4502-99f2-758cd4a3c1c5" />

<br><br>

**Fetching data**

for initial restaurant api call it is done in its own file. I choose this over a useEffect because it is a better separation of concerns and allows for better reusability for other components. 

<img width="460" height="274" alt="Screenshot 2026-12-17 at 7 49 55 PM" src="https://github.com/user-attachments/assets/01fd5fe2-53fb-4cf9-87fc-d2233ba79966" />

after fetching the restaurants in the initial call i use filter to separate the data into the different variables to pass to the different pages. 

<img width="404" height="173" alt="Screenshot 2026-12-17 at 7 51 43 PM" src="https://github.com/user-attachments/assets/6487fc56-0086-44a6-a3e2-79512631d3a4" />

I then pass the separate data and photos to the different components using the context provider.

<img width="258" height="283" alt="Screenshot 2026-12-17 at 7 53 26 PM" src="https://github.com/user-attachments/assets/5c76de18-0cec-4d9b-84e1-d1fdef43ee18" />

the component then deconstructs the needed restaurant data from the contextProvider and maps through the data to render the cards for each restaurant.

<img width="1355" height="189" alt="Screenshot 2026-12-17 at 7 55 51 PM" src="https://github.com/user-attachments/assets/19d179a4-8084-4aa7-bcc4-d9c7a55cf391" />

<br><br>

**Filtering data** <br>
coming soon.

<br><br>

**Authorization** 

auth is handled with the frontend making api calls with the form data to the server which routes it to the correct controller for register, login, logout.

<img width="574" height="514" alt="Screenshot 2026-12-17 at 8 35 31 PM" src="https://github.com/user-attachments/assets/0e23f551-f9e3-49ee-8431-4c809c2f9c0a" />

check auth routes to the getCurrentUser controller which checks if request has a session with a user.id attached. If yes it returns isloggedin === true and the username in the response object, returns false if not. 
once check is complete checkAuth will set the UI to the username. 

<img width="399" height="426" alt="Screenshot 2026-12-17 at 8 02 41 PM" src="https://github.com/user-attachments/assets/62efb74f-a6c1-40a1-87fb-fc380bfa2f99" />
<img width="598" height="410" alt="Screenshot 2026-12-17 at 8 03 37 PM" src="https://github.com/user-attachments/assets/c64593de-ef24-4947-9988-2bd850ea1f79" />


register follows the same pattern, api call to auth controller registerUser function. 

registerUser function deconstructs the username, email and password from the req.body. If all fields exist i used regex for the username and validatorJs to ensure proper formatting. I then check if the user exists in the users table, if not i hash the users inputted password before inserting into the users table. Then set the req.session.userId = lastId now express-session handles the cookie for the session. 

<img width="631" height="357" alt="Screenshot 2026-12-17 at 7 59 37 PM" src="https://github.com/user-attachments/assets/b3d0b0c7-498e-41d8-8f6f-4b74d03e9810" />

<img width="751" height="669" alt="Screenshot 2026-12-17 at 8 21 07 PM" src="https://github.com/user-attachments/assets/80831de3-acdd-4669-8edd-be0d167664d1" />

<br>

<img width="167" height="155" alt="Screenshot 2026-12-17 at 8 17 09 PM" src="https://github.com/user-attachments/assets/e3655a8a-a5d4-4f79-b586-ee75e0f3b67b" />

<br><br>

login in works the same way but checks if the users inputted passwords matches the hashed password in the table with bcrypt compare 

<br>

logout uses session destroy and clearCookie to ensure the session is not valid anymore.

<img width="392" height="181" alt="Screenshot 2026-12-17 at 8 25 25 PM" src="https://github.com/user-attachments/assets/0ffb5a13-0d86-4005-a5e1-e2774851273c" />

<br>

animations are created in GSAP, Tailwind for all the styling, SQLite for the database. 



