## StudentIDCard.jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
 |1| jsx:4| React Fragment|jsx needs one parent element or react fragment| wrapped in fragment<></>
 |2|jsx:5|Atrribute error| React jsx use this attribute ClassName camel case | changed to className
 |3|jsx:7|Flower bracket | while passing the object property to child it will wrapped in flower bracket javascript code| { student.name}
 |4|jsx:8| Not self close| invalid syntax not closed the angle bracket|<hr />

 ## 02-CourseFeeSummary .jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx:8|Attribute error|In react style expects a js object not a css strings|used flower brackets style={{padding:"10px",color:"navy"}}
|2|jsx:11| spell error |In variable name we have given finalFee while in returning finalfee wrong reference| i corrected to this {finalFee}
|3|jsx:12|if /else error| if and else statement directly we cannot use in jsx| i used ternary operator  {isWeekend ? "Weekend" : "Weekday"}

## 03-EnquiryForm.jsx 
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx:4| for="name"|Attribute error|react uses htmlFor in one line used htmlFor and in one line for | htmlFor
|2|jsx:7|value="react.js"|it reades only input | there is no event handler performed like onchange | defaultValue 
|3|jsx:8| Boolean value error| false is in strings | i used flowerbracket {false}

## 04-StudentPortalHeader .jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx:1|Name error|function name is in lowercase react thinks it built html element|function Header(){} while importing to app component there want to be use <Header />
|2|jsx:5|missing statement|function courseList not given return statement| return()

## 05- TrainerCard.jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx:8|Runtime error| in line number we written{trainer}it cannot render |{trainer.name}
|2|jsx:11|Logic error| we passed string to by passing prop object|<badge label="Mentor"/>

## 06- DashboardLayout.jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx.25|Comment syntax error| in react comment syntax is like this{/**/}|my fix {/**/}
|2|jsx:27|Stirng used instead of array|beacuse while passing the data we want to use array method|{[""]}
|3|jsx:29|syntax error|While rendering the component bug is footer component rended like this{footer/}


## 07-CourseCard.jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx:1|Runtime Error|Props received as separate parameters|React passes props as a single object destructuring concept |used ({})
|2|Runtime Error|Fee value was passed as a string|fee={18999}
|3|Logic Error|Used duraton instead of duration|duration={16}

## 08-AttendancePanel.jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx:5|Logic Error|children prop was not rendered inside Panel| Added {children}
|2|jsx:19|  Greeting was called without the name prop|added Greeting name  <Greeting name="Priya" />

## 09-StudentProfile.jsx
|---|---|---|---|---|
#|BUGS |FILE: LINE| TYPE| WHY IT IS WRONG| MY FIX|
|1|jsx:15|logic error|Passed the student object using the student prop| Passed priya.name, priya.city and priya.age 
|2|jsx:16|logic error|in jsx:7 we have given{age+1} value as given in string it will prints 211 |we used {21}


## 10-ClassResults.jsx
|---|---|---|---|---|
| BUGS | FILE: LINE | TYPE | WHY IT IS WRONG | MY FIX |
| 1 | jsx:9 | Logic Error | sort() modifies the original students array, so RollOrder also displays students in sorted order. | Used [...students].sort() to create a copy of the array. |
| 2 | jsx:25 | Logic Error | Inside map(), we used curly brackets without a return statement, so the list items are not rendered. | Added return before the li element. |
| 3 | jsx:14 | Console Warning | While using map() to display list items, we did not provide a unique key to the li element. | Added key={s.id}. |

## 11-WeeklyTimetable.jsx
|---|---|---|---|---|
| BUGS | FILE: LINE | TYPE | WHY IT IS WRONG | MY FIX |
| 1 | jsx:12 | Runtime Error | timetable is an object, so it does not have a length property. | Used Object.keys(timetable).length |
| 2 | jsx:19 | Console Warning | We cannot use map() directly on an object. | Used Object.entries(timetable).map() |
| 3 | jsx:20 | Console Warning | Fragment inside map() does not have a unique key. | Used Fragment key={day} |


## 12-ReusableList.jsx
|---|---|---|---|---|
| BUGS | FILE: LINE | TYPE | WHY IT IS WRONG | MY FIX |
| 1 | jsx:42 | Runtime Error | Batches List component was missing the items prop, so items.map() cannot execute. | Created batches array and passed items={batches}. |
| 2 | jsx:7 | Console Warning | Key was given to span instead of the li element returned by map(). | Moved key={item[keyField]} to li. |
| 3 | jsx:36| Console Warning | Student names were used as keys, but Rahul appears twice, creating duplicate keys. | Used unique id as keyField instead of name. |



## 13-ResultCards.jsx
|---|---|---|---|---|
| BUGS | FILE: LINE | TYPE | WHY IT IS WRONG | MY FIX |
| 1 | jsx:9 | Compile Error | Ternary operator was used without the false condition (:) part. | Replaced ternary with && operator. |
| 2 | jsx:12 | Logic Error | When pendingFees is 0, the && expression returns 0 and React displays it on the screen. | Used pendingFees > 0 instead of pendingFees. |
| 3 | jsx:18,21 | Console Warning | className can receive false when the student fails. | Used ternary operator to return pass or fail as a string. |


## 14-CourseCatalogueStates.jsx
| BUGS | FILE: LINE | TYPE | WHY IT IS WRONG | MY FIX |
|---|---|---|---|---|
| 1 | jsx:3 | Logic Error | Loading message was not returned from the if condition, so it was not displayed. | Added return before the p element. |
| 2 | jsx:6 | Logic Error | Empty array is truthy in JavaScript, so !courses does not detect an empty list. | Used courses.length === 0 to check whether the array is empty. |


## 15-FeeStatusBadges.jsx
|---|---|---|---|---|
| BUGS | FILE: LINE | TYPE | WHY IT IS WRONG | MY FIX |
| 1 | jsx:5| Logic Error | Used assignment operator (=) instead of comparison operator (===), which changes the status to paid every time. | Changed = to ===. |
| 2 | jsx:13 | Logic Error | Incorrect operator  in className condition, so the overdue condition does not work correctly. | Added  the ternary condition. |








