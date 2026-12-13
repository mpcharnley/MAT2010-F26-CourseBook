var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "preface",
  "level": "1",
  "url": "preface.html",
  "type": "Preface",
  "number": "",
  "title": "Preface",
  "body": "  Introduction  This eBook contains all of the course material for our MAT 2010 class this semester. It is NOT a substitute for attending class, participating in the activities, completing the online homework, and reading the textbook. It is meant to be a supplement to all of these, allowing you to go back and review material\/solutions that were confusing to you when you saw them the first time. This is the blank version of the book, which contains empty versions of all class notes and activities. These will be updated before each class so that you can download or print out the notes to write on in class. The other version of the book, available on Canvas, contains the filled-in version of these notes and the answers to worksheets after they are graded.    Course Notes  These are the notes that were covered during class time. The hand-written version of the notes that was actually presented is available directly from the course Canvas page. These notes are a typed version that covers the same content in a similar level of detail.    In-Class Activities  Copies of any in-class activities are available here. This is not a substitute for working on the activity in-class, but if you would like a blank copy to reattempt later in the semester, you can find it here.    Handouts  Any helpful handouts or notes sheets will be included here.    Homework  Any hand-in homework that does not come directly from an in-class activity will be available here. The online homework is a separate part of the course, available from our Canvas site.   "
},
{
  "id": "notes-week-01",
  "level": "1",
  "url": "notes-week-01.html",
  "type": "Section",
  "number": "",
  "title": "Week 1",
  "body": " Week 1   This is an outline of the topics we covered in the first week of class.     Monday 8\/31     Introduction to the class    Introduction to limits    Average and Instantaneous rates of change       Introduction to the Course  Welcome to Calculus 1!  What is the point of this course?        A red car passes through an intersection at noon traveling east at 40 mph. A blue care pass through the same intersection at 12:15pm heading north at a rate of 45 mph. If both cars keep going straight in the same direction, how fast is the distance between them changing at 1pm?      What should the radius and height of a cylindrical can be to minimize the surface area if the volume must be 1 L?       Introduction to the People  Who am I?  Who are all of you? Take about 3 minutes to introduce yourself to the people around you. These are going to be your companions on this semester-long journey that we have together. When we come back together, I'll want everyone to introduce themselves with their name and intended major\/career path.      Syllabus and Canvas Overview  First off, the syllabus. The entire syllabus is available on our Canvas site.     Basic info    Qualifying    Attendance    Student Hours    Homework    Quizzes and Tests    Grade Policy and Final Exam Requirements    AI and Calculators     For the Canvas site:   Home page    Modules    Agenda page with notes    Cengage for homework and eBook         Introduction to Limits  The main concept that sets Calculus apart from Precalculus is the idea of a limit. Before, if we couldn't plug something into a function, we just gave up. Now, we want to be a little more particular about that.    Consider the function . Investigate what looks like near .         Consider the function . Investigate what looks like near .    We want to have a mathematical way to distinguish between these two scenarios, one where it looks like there should be a value and one where there should not be. This is the idea of approaching a value is the idea of a limit.     Why care about this?  It turns out that there are a surprising number of physical problems that revolve around this issue. We'll cover two of them today.    The Tangent Problem    Find the equation of the tangent line to the graph of at .        The Velocity Problem  If you're driving in a car, you have a speedometer that tells you how fast you're going at a particular moment in time. However, if I gave you a function (or graph) of your position as a function of time, how would you get instantaneous velocity from that?    If an object is dropped from a height, physics tells us that the distance the object has fallen is given by where is in seconds and is in meters. If a ball is dropped off a skyscraper, how fast is it moving after 3 seconds?       Both of these examples are similar. In each case, we   Wanted something that we couldn't directly find    Found an approximation to that by looking at an average rate of change, then    Made the gap smaller and smaller to get to the instantaneous rate of change.         Find the equation of the tangent line to the graph of at .       Tuesday 9\/1     Motivation for limits.    Definition of a limit.    Reading limits from graphs.       The Velocity Problem  If you're driving in a car, you have a speedometer that tells you how fast you're going at a particular moment in time. However, if I gave you a function (or graph) of your position as a function of time, how would you get instantaneous velocity from that?    If an object is dropped from a height, physics tells us that the distance the object has fallen is given by where is in seconds and is in meters. If a ball is dropped off a skyscraper, how fast is it moving after 3 seconds?       Both of these examples are similar. In each case, we   Wanted something that we couldn't directly find    Found an approximation to that by looking at an average rate of change, then    Made the gap smaller and smaller to get to the instantaneous rate of change.         Set up how you would find the equation of the tangent line to the graph of at .       Definition of a Limit  Now let's try to give a bit more of a specific definition to this idea we've been hinting at so far. In some sense, we want to talk about the value of a function looks like it's getting closer to as the input approaches a given value.   The Limit, attempt 1   Let be a function defined around some point (but not necessarily at ). We say that , which is read the limit of as approaches is ,    This seems all well and good for all of the examples we've talked about before: because     However, not everything works so well.    Consider the statement .    So, maybe that definition wasn't so great. We would like a limit to be a single number, and want the function values to actually get close to the target point, not just closer .      Let be a function defined around some point (but not necessarily at ). We say that , which is read the limit of as approaches is ,    Why is this better?  The other main point is that limits don't have to exist.     Graphical Limits  One of the best ways to try to read\/interpret limits is from graphs. We already saw how tables can be used to approximate limits; graphs make that process even easier.    Consider the function represented by the graph below.     g(x) = x+4  f(x)=1-(x-1)^2              Determine each of the following limits, or state that they don't exist.                              For the function whose graph is drawn below, determine each of the following limits, if they exist.     g(x) = x+3  h(x)=-x\/2  f(x)=1-(x-3)^2  r(x)=(1\/4)*(x^2 - 4)                                                A special limit    Use the graph below to approximate the value of      f(x)=sin(x)\/x                 Wednesday 9\/2     Investigate one-sided limits.    Understand the various ways in which a limit may not exist.       Limits that Don't Exist  We saw last class a few examples of limits that didn't exist.     g(x) = x+4  f(x)=1-(x-1)^2              However, if I look just from the left or just from the right as I approach the point where the limit doesn't exist, I do actually get a value. Since it may be useful to have or look at these values, we define them.       Let be a function defined near a point (but not necessarily at ).        Consider the graph of the function sketched below.     g(x) = x  r(x) = x\/2  f(x) = 2*(x+2)^2 - 2  h(x)= (x-3)^2 - 2                   Determine each of the following or state that they do not exist                                                   Based on our previous example, as well as thinking about how the definitions of limits and one-sided limits relate, we get the following theorem.            Ways for Limits to Not Exist  We've now seen one way for limits to not exist:  But what else can happen?      Limits by Oscillation    Investigate .        Limits that go to infinity    Investigate .    In order to properly describe what is happening here, we write       We say that      Consider the function . Describe the behavior of this function near .        We say that the function has a vertical asymptote at if any of the following are true:      Analyze the vertical asymptotes of .    Besides functions with denominators, another function that has a vertical asymptote is .     Friday 9\/4     Evaluate limits using direct substitution.    Use the limit laws to evaluate limits.       Limits by Direct Substitution  Now we want to actually start evaluating limits. We'll do this over a few days, but we'll start with the simple case here.  It would be really great if there was a way to do this that didn't involve plugging in a bunch of values or trying to draw and look at a graph. Ideally, we could just plug the limiting value into the function and get the correct answer for a limit. It turns out that this sometimes works, and we need to figure out what those cases are.    Let be a function and a value. If  then .    We want to work towards filling in what that condition is for the theorem over the course of today. There are two pieces that will get us there   A few basic limits, and    Limit Laws, to combine them together.         Basic Limits  There are a few basic limits that we will use over and over again. These are the ones that we will start with.    Let be a real number. Then    The easiest way to verify these limits is by looking at graphs, but intuitively, they also make sense.      Limit Laws  The book lists out a bunch of laws for combining limits. I'll put them all here for the sake of completeness, but you don't really need to memorize them. The main rule is that if the operation is allowed on the limiting values, it generally works in the limit context.    Let and be real numbers, and let and be functions such that                    as long as      for any positive integer      for any positive integer . If is even, then we also need .             So what kinds of functions satify the direct substitution property?    So, we then end up with the following.    Let be a function and a value. If  then .    What happens if the denominator is zero? Well, that's a story for next class.    "
},
{
  "id": "notes-week-01-3-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Introduction to the class    Introduction to limits    Average and Instantaneous rates of change    "
},
{
  "id": "notes-week-01-3-4-1",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-4-1",
  "type": "Example",
  "number": "1",
  "title": "",
  "body": "  A red car passes through an intersection at noon traveling east at 40 mph. A blue care pass through the same intersection at 12:15pm heading north at a rate of 45 mph. If both cars keep going straight in the same direction, how fast is the distance between them changing at 1pm?   "
},
{
  "id": "notes-week-01-3-4-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-4-2",
  "type": "Example",
  "number": "2",
  "title": "",
  "body": "  What should the radius and height of a cylindrical can be to minimize the surface area if the volume must be 1 L?   "
},
{
  "id": "notes-week-01-3-7-1-3",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-7-1-3",
  "type": "Example",
  "number": "3",
  "title": "",
  "body": "  Consider the function . Investigate what looks like near .   "
},
{
  "id": "notes-week-01-3-8-1",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-8-1",
  "type": "Example",
  "number": "4",
  "title": "",
  "body": "  Consider the function . Investigate what looks like near .   "
},
{
  "id": "notes-week-01-3-9-2-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-9-2-2",
  "type": "Example",
  "number": "5",
  "title": "",
  "body": "  Find the equation of the tangent line to the graph of at .   "
},
{
  "id": "notes-week-01-3-10-1-3",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-10-1-3",
  "type": "Example",
  "number": "6",
  "title": "",
  "body": "  If an object is dropped from a height, physics tells us that the distance the object has fallen is given by where is in seconds and is in meters. If a ball is dropped off a skyscraper, how fast is it moving after 3 seconds?   "
},
{
  "id": "notes-week-01-3-12-1",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-12-1",
  "type": "Example",
  "number": "7",
  "title": "",
  "body": "  Find the equation of the tangent line to the graph of at .   "
},
{
  "id": "notes-week-01-4-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Motivation for limits.    Definition of a limit.    Reading limits from graphs.    "
},
{
  "id": "notes-week-01-4-3-1-3",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-3-1-3",
  "type": "Example",
  "number": "8",
  "title": "",
  "body": "  If an object is dropped from a height, physics tells us that the distance the object has fallen is given by where is in seconds and is in meters. If a ball is dropped off a skyscraper, how fast is it moving after 3 seconds?   "
},
{
  "id": "notes-week-01-4-5-1",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-5-1",
  "type": "Example",
  "number": "9",
  "title": "",
  "body": "  Set up how you would find the equation of the tangent line to the graph of at .   "
},
{
  "id": "def-limit-ver1",
  "level": "2",
  "url": "notes-week-01.html#def-limit-ver1",
  "type": "Definition",
  "number": "10",
  "title": "The Limit, attempt 1.",
  "body": " The Limit, attempt 1   Let be a function defined around some point (but not necessarily at ). We say that , which is read the limit of as approaches is ,   "
},
{
  "id": "notes-week-01-4-7-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-7-2",
  "type": "Example",
  "number": "11",
  "title": "",
  "body": "  Consider the statement .   "
},
{
  "id": "def-limit-ver2",
  "level": "2",
  "url": "notes-week-01.html#def-limit-ver2",
  "type": "Definition",
  "number": "12",
  "title": "",
  "body": "  Let be a function defined around some point (but not necessarily at ). We say that , which is read the limit of as approaches is ,   "
},
{
  "id": "notes-week-01-4-9-1-3",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-9-1-3",
  "type": "Example",
  "number": "13",
  "title": "",
  "body": "  Consider the function represented by the graph below.     g(x) = x+4  f(x)=1-(x-1)^2              Determine each of the following limits, or state that they don't exist.                        "
},
{
  "id": "notes-week-01-4-10-1",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-10-1",
  "type": "Example",
  "number": "14",
  "title": "",
  "body": "  For the function whose graph is drawn below, determine each of the following limits, if they exist.     g(x) = x+3  h(x)=-x\/2  f(x)=1-(x-3)^2  r(x)=(1\/4)*(x^2 - 4)                                            "
},
{
  "id": "notes-week-01-4-11-1-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-11-1-2",
  "type": "Example",
  "number": "15",
  "title": "",
  "body": "  Use the graph below to approximate the value of      f(x)=sin(x)\/x            "
},
{
  "id": "notes-week-01-5-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Investigate one-sided limits.    Understand the various ways in which a limit may not exist.    "
},
{
  "id": "def-one-sided-limits",
  "level": "2",
  "url": "notes-week-01.html#def-one-sided-limits",
  "type": "Definition",
  "number": "16",
  "title": "",
  "body": "  Let be a function defined near a point (but not necessarily at ).   "
},
{
  "id": "notes-week-01-5-5-1",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-5-5-1",
  "type": "Example",
  "number": "17",
  "title": "",
  "body": "  Consider the graph of the function sketched below.     g(x) = x  r(x) = x\/2  f(x) = 2*(x+2)^2 - 2  h(x)= (x-3)^2 - 2                   Determine each of the following or state that they do not exist                                                "
},
{
  "id": "thm-one-sided-limits",
  "level": "2",
  "url": "notes-week-01.html#thm-one-sided-limits",
  "type": "Theorem",
  "number": "18",
  "title": "",
  "body": "      "
},
{
  "id": "notes-week-01-5-8-1-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-5-8-1-2",
  "type": "Example",
  "number": "19",
  "title": "",
  "body": "  Investigate .   "
},
{
  "id": "notes-week-01-5-9-1-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-5-9-1-2",
  "type": "Example",
  "number": "20",
  "title": "",
  "body": "  Investigate .   "
},
{
  "id": "def-infinite-limits",
  "level": "2",
  "url": "notes-week-01.html#def-infinite-limits",
  "type": "Definition",
  "number": "21",
  "title": "",
  "body": "  We say that   "
},
{
  "id": "notes-week-01-5-10-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-5-10-2",
  "type": "Example",
  "number": "22",
  "title": "",
  "body": "  Consider the function . Describe the behavior of this function near .   "
},
{
  "id": "def-vertical-asymptote-one",
  "level": "2",
  "url": "notes-week-01.html#def-vertical-asymptote-one",
  "type": "Definition",
  "number": "23",
  "title": "",
  "body": "  We say that the function has a vertical asymptote at if any of the following are true:   "
},
{
  "id": "notes-week-01-5-11-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-5-11-2",
  "type": "Example",
  "number": "24",
  "title": "",
  "body": "  Analyze the vertical asymptotes of .   "
},
{
  "id": "notes-week-01-6-2",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Evaluate limits using direct substitution.    Use the limit laws to evaluate limits.    "
},
{
  "id": "thm-direct-substitution-v1",
  "level": "2",
  "url": "notes-week-01.html#thm-direct-substitution-v1",
  "type": "Theorem",
  "number": "25",
  "title": "",
  "body": "  Let be a function and a value. If  then .   "
},
{
  "id": "thm-basic-limits",
  "level": "2",
  "url": "notes-week-01.html#thm-basic-limits",
  "type": "Theorem",
  "number": "26",
  "title": "",
  "body": "  Let be a real number. Then   "
},
{
  "id": "thm-limit-laws-intro",
  "level": "2",
  "url": "notes-week-01.html#thm-limit-laws-intro",
  "type": "Theorem",
  "number": "27",
  "title": "",
  "body": "  Let and be real numbers, and let and be functions such that                    as long as      for any positive integer      for any positive integer . If is even, then we also need .      "
},
{
  "id": "thm-direct-substitution-v2",
  "level": "2",
  "url": "notes-week-01.html#thm-direct-substitution-v2",
  "type": "Theorem",
  "number": "28",
  "title": "",
  "body": "  Let be a function and a value. If  then .   "
},
{
  "id": "notes-week-02",
  "level": "1",
  "url": "notes-week-02.html",
  "type": "Section",
  "number": "",
  "title": "Week 2",
  "body": " Week 2   Tuesday 9\/8     Compute limits of functions using the limit laws.    Compute limits of indeterinate form limits using algebraic cancellation, radical simplification, or special limits.       Indeterminate Forms  Before we get started on new topics for today, let's review the direct substitution property from last class.    Let be a function and a real number. If is:   a polynomial or algebraic function without denominator, or    a rational function of the form where and are polynomials and    Then .         Compute the following limits.      .       .       .        Indeterminate Forms  All of this before had a setup where the denominator was not zero. But what happens if it is? The direct substitution property does not apply here. However, in some cases, there may be something we can do.    An indeterminate form is a limit of the form where       In our case indeterminate means that the actual value of the limit is not determined by the expression when we just plug in .      Evaluating Indeterminate Limits  So, how can we try to evaluate these? The normal approach is to use algebraic simplification to reduce to a scenario where we can plug in the desired value and get something that is not indeterminate.    Use algebraic simplification to compute the limit        Be very careful with the notation in these limits. The expression and chain of steps need to make logical sense. In particular, you need to write lim at each step until you actually take the limit (that is, plug in the desired value).    Evaluate .        Evaluate .       Other Limits to Evaluate  There are two other types of limits that we need to be careful about evaluating:   Piecewise Functions, and    Special Trigonometric Limits.     We'll start with the trig limits. On the first worksheet, we had the first important trigonometric limit: . From this, we can prove a second limit.    Compute .        Piecewise Functions  For piecewise functions, we need to care about all of the places that the function changes definition. At each of those, we'll want to use one-sided limits to determine if the limit exists and what it is.    Compute each of the following limits:      .       .               For the function compute .       Wednesday 9\/9     Practice with limits involving indeterminate forms.    Review and practice with vertical asymptotes.       Limits Involving Infinity  Our next few days will cover limits involving infinity. There are two main types of this: .      Limits equalling infinity  The key point with these limits is that they don't exist. There is no real number that the function gets close to as . However, we use as a shorthand notation.  How do we get functions to do this?     Recall the definition of vertical asymptote from a previous class.      Find all vertical asymptotes of . Determine the behavior of near these asymptotes.        Find all vertical asymptotes of . Determine the behavior of near these asymptotes.        Find all vertical asymptotes of . Determine the behavior of near these asymptotes.       Friday 9\/11     Understand the idea of limits as the input variable goes to infinity.    Compute horizontal asymptotes using this approach.    Quiz on one-sided limits and indeterminate forms.       Limits as goes to infinity  Last time, we discussed limits where the answer was . This gave us vertical asymptotes of our functions. Now, we want to look at the other kind of limit involving infinity, one where the variable goes to infinity.  For a function , what does mean or represent?    Let be a function defined on some interval . We say that if         The line is called a horizontal asymptote of the curve if    Note that being a horizontal asymptote does not mean that you can't cross the line. It's just this limiting condition.      Find the vertical and horizontal asymptotes of the function represented by these graphs.      g(x) = -1*(x+1)^2\/((x-1)*(x+4))  f(x)=3*(x+1)^2\/((x-1)*(x+4))              g(x) = -1*(x+1)^2\/((x-1)*(x+4))  f(x)=3*(x+1)^2\/((x-1)*(x+4))                 Key Examples  One of the most common functions to look at with this kind of problem is powers of .    Determine the value of .    We can therefore make a statement about what happens to these kinds of expressions for any power of :     One of the main uses of this result is finding horizontal asymptotes of rational functions.    Find the horizontal asymptotes of the function .      "
},
{
  "id": "notes-week-02-2-2",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Compute limits of functions using the limit laws.    Compute limits of indeterinate form limits using algebraic cancellation, radical simplification, or special limits.    "
},
{
  "id": "thm-direct-sub-final",
  "level": "2",
  "url": "notes-week-02.html#thm-direct-sub-final",
  "type": "Theorem",
  "number": "29",
  "title": "",
  "body": "  Let be a function and a real number. If is:   a polynomial or algebraic function without denominator, or    a rational function of the form where and are polynomials and    Then .   "
},
{
  "id": "notes-week-02-2-4-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-4-1",
  "type": "Example",
  "number": "30",
  "title": "",
  "body": "  Compute the following limits.      .       .       .    "
},
{
  "id": "def-indetForms-one",
  "level": "2",
  "url": "notes-week-02.html#def-indetForms-one",
  "type": "Definition",
  "number": "31",
  "title": "",
  "body": "  An indeterminate form is a limit of the form where   "
},
{
  "id": "notes-week-02-2-6-1-3",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-6-1-3",
  "type": "Example",
  "number": "32",
  "title": "",
  "body": "  Use algebraic simplification to compute the limit    "
},
{
  "id": "notes-week-02-2-7-2",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-7-2",
  "type": "Example",
  "number": "33",
  "title": "",
  "body": "  Evaluate .   "
},
{
  "id": "notes-week-02-2-8-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-8-1",
  "type": "Example",
  "number": "34",
  "title": "",
  "body": "  Evaluate .   "
},
{
  "id": "notes-week-02-2-9-1-4",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-9-1-4",
  "type": "Example",
  "number": "35",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-02-2-10-1-3",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-10-1-3",
  "type": "Example",
  "number": "36",
  "title": "",
  "body": "  Compute each of the following limits:      .       .         "
},
{
  "id": "notes-week-02-2-11-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-2-11-1",
  "type": "Example",
  "number": "37",
  "title": "",
  "body": "  For the function compute .   "
},
{
  "id": "notes-week-02-3-2",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Practice with limits involving indeterminate forms.    Review and practice with vertical asymptotes.    "
},
{
  "id": "notes-week-02-3-5-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-3-5-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vertical asymptote "
},
{
  "id": "notes-week-02-3-6-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-3-6-1",
  "type": "Example",
  "number": "38",
  "title": "",
  "body": "  Find all vertical asymptotes of . Determine the behavior of near these asymptotes.   "
},
{
  "id": "notes-week-02-3-7-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-3-7-1",
  "type": "Example",
  "number": "39",
  "title": "",
  "body": "  Find all vertical asymptotes of . Determine the behavior of near these asymptotes.   "
},
{
  "id": "notes-week-02-3-8-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-3-8-1",
  "type": "Example",
  "number": "40",
  "title": "",
  "body": "  Find all vertical asymptotes of . Determine the behavior of near these asymptotes.   "
},
{
  "id": "notes-week-02-4-2",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand the idea of limits as the input variable goes to infinity.    Compute horizontal asymptotes using this approach.    Quiz on one-sided limits and indeterminate forms.    "
},
{
  "id": "notes-week-02-4-3-1-2",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-4-3-1-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vertical asymptotes "
},
{
  "id": "def-limit-to-inf",
  "level": "2",
  "url": "notes-week-02.html#def-limit-to-inf",
  "type": "Definition",
  "number": "41",
  "title": "",
  "body": "  Let be a function defined on some interval . We say that if   "
},
{
  "id": "def-horiz-asympt",
  "level": "2",
  "url": "notes-week-02.html#def-horiz-asympt",
  "type": "Definition",
  "number": "42",
  "title": "",
  "body": "  The line is called a horizontal asymptote of the curve if   "
},
{
  "id": "notes-week-02-4-5-1",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-4-5-1",
  "type": "Example",
  "number": "43",
  "title": "",
  "body": "  Find the vertical and horizontal asymptotes of the function represented by these graphs.      g(x) = -1*(x+1)^2\/((x-1)*(x+4))  f(x)=3*(x+1)^2\/((x-1)*(x+4))              g(x) = -1*(x+1)^2\/((x-1)*(x+4))  f(x)=3*(x+1)^2\/((x-1)*(x+4))             "
},
{
  "id": "notes-week-02-4-6-1-3",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-4-6-1-3",
  "type": "Example",
  "number": "44",
  "title": "",
  "body": "  Determine the value of .   "
},
{
  "id": "notes-week-02-4-7-2",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-4-7-2",
  "type": "Example",
  "number": "45",
  "title": "",
  "body": "  Find the horizontal asymptotes of the function .   "
},
{
  "id": "notes-week-03",
  "level": "1",
  "url": "notes-week-03.html",
  "type": "Section",
  "number": "",
  "title": "Week 3",
  "body": " Week 3   This is an outline of the topics we covered in Week 3 of the semester, from September 14 to September 18.    Monday 9\/14     Review computing limits as     Solve more complicated problems involving horizontal asymptotes.       Horizontal Asymptotes, Round 2  Last time, we looked at horizontal asymptotes of simple rational functions. What was the main property we used, and how did we set up the problem to make that useful?    Compute and for the function .       Recall that we could also get to this same point by looking at horizontal asymptotes of functions; that also requires taking the limit as goes to infinity and negative infinity. Some problems, however, are not as simple as the one we just computed.    Find the horizontal asymptotes of the function        Other Limits  Outside of rational functions, there are other functions with horizontal asymptotes that are worth looking into.    Analyze the horizontal asymptotes of the following functions.      and               and           Compute         Investigate and for the function .        Evaluate .        Compute .       Tuesday 9\/15     Determine all vertical and horizontal asymptotes of functions       Horizontal and Vertical Asymptotes  From previous classes, recall the definition of horizontal and vertical asymptote.  Today, we want to work on answering questions that involve finding all vertical and horizontal asymptotes of a function.       Find all horizontal and vertical asymptotes of the function . Use this information to draw a rough sketch of the graph of this function.        Determine all vertical and horizontal asymptotes of the function .        Compute .       Wednesday 9\/16     Understand the definition of continuity    Be able to determine if and where a function is continuous    Find a value of a constant needed to make a function continuous.       Continuity  Today we start our discussion of continuity. Informally, this is the idea that you can draw the graph of a continuous function without picking up your pencil.    Let be a function defined on an interval containing a point . We say that is continuous at if          How can discontinuities happen? Well, the function needs to fail the definition of continuity.      At what -values is the function , whose graph is drawn below, discontinuous?     g(x) = x+3  f(t) = (t^3 - 1, 2 - t^2)  h(x) = 3-2*(x-1)^2  r(x) = 2-1\/(x-4)^2                        Show that is continuous at all real numbers except for . For each of those two points, is it possible to redefine the function so that it is continuous there?      Next, we have a few more definitions surrounding continuity.    Let be a function defined on some interval around a point . We say that    From this, and using our direct substitution property from earlier, what can we say about some specific functions that are continuous?     Properties of Continuous Functions    Let and be two functions that are both continuous at , and let be any real number. Then    We can use these facts to evaluate limits and analyze functions.    Where is the function written below continuous?          Evaluate .      Is it possible to choose a value for the constant to make the function below continuous? If so, what is it? If not, why not?        Friday 9\/18     Explore more advanced applications of continuity.    Use the Intermediate Value Theorem to show that certain equations have solutions on given intervals.       Compositions  Another type of combining functions that we've seen in the past is composition of functions. How does continuity work with that?       If and are functions so that         Where is the function below continuous?        Intermediate Value Theorem (IVT)  The intermediate value theorem (IVT) is one of the main results involving continuity that has both theoretical and practical applications.          Let be a function that is         The main application of the Intermediate Value Theorem is to find (or, at least, prove the existence of) zeros of complicated functions.    Show that the function has a root between and .      "
},
{
  "id": "notes-week-03-3-2",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review computing limits as     Solve more complicated problems involving horizontal asymptotes.    "
},
{
  "id": "notes-week-03-3-3-1-3",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-3-1-3",
  "type": "Example",
  "number": "46",
  "title": "",
  "body": "  Compute and for the function .   "
},
{
  "id": "notes-week-03-3-4-2",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-4-2",
  "type": "Example",
  "number": "47",
  "title": "",
  "body": "  Find the horizontal asymptotes of the function    "
},
{
  "id": "notes-week-03-3-5-1-3",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-5-1-3",
  "type": "Example",
  "number": "48",
  "title": "",
  "body": "  Analyze the horizontal asymptotes of the following functions.      and               and     "
},
{
  "id": "notes-week-03-3-6-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-6-1",
  "type": "Example",
  "number": "49",
  "title": "",
  "body": "  Compute    "
},
{
  "id": "notes-week-03-3-7-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-7-1",
  "type": "Example",
  "number": "50",
  "title": "",
  "body": "  Investigate and for the function .   "
},
{
  "id": "notes-week-03-3-8-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-8-1",
  "type": "Example",
  "number": "51",
  "title": "",
  "body": "  Evaluate .   "
},
{
  "id": "notes-week-03-3-9-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-9-1",
  "type": "Example",
  "number": "52",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-03-4-2",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Determine all vertical and horizontal asymptotes of functions    "
},
{
  "id": "notes-week-03-4-4-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-4-4-1",
  "type": "Example",
  "number": "53",
  "title": "",
  "body": "  Find all horizontal and vertical asymptotes of the function . Use this information to draw a rough sketch of the graph of this function.   "
},
{
  "id": "notes-week-03-4-5-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-4-5-1",
  "type": "Example",
  "number": "54",
  "title": "",
  "body": "  Determine all vertical and horizontal asymptotes of the function .   "
},
{
  "id": "notes-week-03-4-6-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-4-6-1",
  "type": "Example",
  "number": "55",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-03-5-2",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand the definition of continuity    Be able to determine if and where a function is continuous    Find a value of a constant needed to make a function continuous.    "
},
{
  "id": "def-continuity",
  "level": "2",
  "url": "notes-week-03.html#def-continuity",
  "type": "Definition",
  "number": "56",
  "title": "",
  "body": "  Let be a function defined on an interval containing a point . We say that is continuous at if   "
},
{
  "id": "notes-week-03-5-5-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-5-5-1",
  "type": "Example",
  "number": "57",
  "title": "",
  "body": "  At what -values is the function , whose graph is drawn below, discontinuous?     g(x) = x+3  f(t) = (t^3 - 1, 2 - t^2)  h(x) = 3-2*(x-1)^2  r(x) = 2-1\/(x-4)^2                   "
},
{
  "id": "notes-week-03-5-6-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-5-6-1",
  "type": "Example",
  "number": "58",
  "title": "",
  "body": "  Show that is continuous at all real numbers except for . For each of those two points, is it possible to redefine the function so that it is continuous there?   "
},
{
  "id": "def-continuity-additions",
  "level": "2",
  "url": "notes-week-03.html#def-continuity-additions",
  "type": "Definition",
  "number": "59",
  "title": "",
  "body": "  Let be a function defined on some interval around a point . We say that   "
},
{
  "id": "thm-prop-cont-fcns",
  "level": "2",
  "url": "notes-week-03.html#thm-prop-cont-fcns",
  "type": "Theorem",
  "number": "60",
  "title": "",
  "body": "  Let and be two functions that are both continuous at , and let be any real number. Then   "
},
{
  "id": "notes-week-03-5-8-1-4",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-5-8-1-4",
  "type": "Example",
  "number": "61",
  "title": "",
  "body": "  Where is the function written below continuous?    "
},
{
  "id": "notes-week-03-5-9-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-5-9-1",
  "type": "Example",
  "number": "62",
  "title": "",
  "body": "  Evaluate .   "
},
{
  "id": "notes-week-03-5-9-2",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-5-9-2",
  "type": "Example",
  "number": "63",
  "title": "",
  "body": "  Is it possible to choose a value for the constant to make the function below continuous? If so, what is it? If not, why not?    "
},
{
  "id": "notes-week-03-6-2",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Explore more advanced applications of continuity.    Use the Intermediate Value Theorem to show that certain equations have solutions on given intervals.    "
},
{
  "id": "thm-continuity-composition",
  "level": "2",
  "url": "notes-week-03.html#thm-continuity-composition",
  "type": "Theorem",
  "number": "64",
  "title": "",
  "body": "  If and are functions so that   "
},
{
  "id": "notes-week-03-6-4-1",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-6-4-1",
  "type": "Example",
  "number": "65",
  "title": "",
  "body": "  Where is the function below continuous?    "
},
{
  "id": "thm-IVT",
  "level": "2",
  "url": "notes-week-03.html#thm-IVT",
  "type": "Theorem",
  "number": "66",
  "title": "",
  "body": "  Let be a function that is   "
},
{
  "id": "notes-week-03-6-7-2",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-6-7-2",
  "type": "Example",
  "number": "67",
  "title": "",
  "body": "  Show that the function has a root between and .   "
},
{
  "id": "notes-week-04",
  "level": "1",
  "url": "notes-week-04.html",
  "type": "Section",
  "number": "",
  "title": "Week 4",
  "body": " Week 4   This is an outline of the topics we covered in week 4, from September 21 to 25.    Monday 9\/21     Understand the definition of the derivative and what it represents.    Compute the derivative at a point for various functions.       Definition of Derivative  The derivative is the next central object in Calculus. We started with limits, mainly because we need them to define the derivative. This object represents the slope of a graph at a given point, or in particular, the slope of the tangent line to the graph of a function.    Let be a function that is defined on some interval around a point . Then, the derivative of at is computed by    Where does this formula come from? We've kind of seen this formula in a variety of contexts already this semester, but now we'll go through them and apply this notation.      Tangent Lines to Graphs  We've seen tangent lines to graphs before; how did we find those slopes?    Compute the slope of the tangent line to the graph of at the point .         Find the slope of the tangent line to the graph of at the point .       Instantaneous Velocity  If the position of an object is given by the function , then how would we compute the instantaneous velocity?    Assume that a toy car has position given by , where is given in seconds and is in meters. Find the speed of the car at .        Any Rate of Change  The key point with derivatives is that they always represent rates of change. If any function is changing, you can measure the instantaneous rate of change using the derivative.      Examples    Find the slope of the tangent line to the graph of at and . Try to use the two different versions of the definition of derivative, one on each of the two points.         Find the slope of the tangent line to the graph of the function at and .        Find the equation of the tangent line to the graph of at .        Find the slope of the tangent line to the graph of the function at and a generic for any .       Tuesday 9\/22     Understand the idea of the derivative as a function and how this shows up in graphs.    Review the different notations for derivatives.       The Derivative as a Function  Last time, we had several examples that had us compute the derivative at multiple points. For instance    Find the slope of the tangent line to the graph of the function at and a generic for any .    It would be great if we didn't have to redo the calculation every time, which is what the generic looks to accomplish. To make this happen in general, we allow to vary and call it .    Let be a function. The derivative of is            Find for .       Notations for the Derivative  There are several different notations for the derivative. Some of these are more useful in different situations, as we will see throughout this course. They also generally arose because Newton and Leibniz discovered Calculus independently at approximately the same time.          If , find .       Higher Derivatives  Since the derivative is a function, we can take the derivative again, and repeat this process over and over.         Wednesday 9\/23     Understand what can make a function differentiable or not.    Relate a function to the graph of its derivative.       Differentiability  We've spend the last few days looking at derivatives and computing them using the limit definition. However, this computation involves a limit, and we've been ignoring a main question up to now: What if that limit doesn't exist?    Let be a function defined on some interval around a point . We say that is differentiable at if      Where is differentiable?         Investigate the differentiability of .      What does a function being not differentiable mean? What does this look like graphically?     Graphical Interpretation  The derivative computes the slope of the tangent line to the graph of a function. This means we can use graphical information about to get graphical information about and vice versa.       Consider the graph of the function below. Use it to sketch a graph of .     f(x)=1\/5*x*(x-3)*(x+2)                        Consider the graph of the function below. Use it to sketch a graph of the continuous function .     a = -3  f(x)=2  g(x) = 1\/2*(4 - (x-1)^2)                          Friday 9\/25     Use patterns in the limit computation of derivative to establish derivative rules.    Apply these rules to compute the derivatives of more complicated functions.       Graphical Interpretation  The derivative computes the slope of the tangent line to the graph of a function. This means we can use graphical information about to get graphical information about and vice versa.       Consider the graph of the function below. Use it to sketch a graph of .     f(x)=1\/5*x*(x-3)*(x+2)                        Consider the graph of the function below. Use it to sketch a graph of the continuous function .     a = -3  f(x)=2  g(x) = 1\/2*(4 - (x-1)^2)                          Derivative Rules  Today starts Chapter 3 and our discussion of derivative rules. These are shortcut rules, all of which come from the definition of the derivative, to allow us to compute these derivatives more efficiently.     Where can we start? What kinds of functions should have easy derivatives?     However, if the function is non-linear, we have more work to do.     The Power Rule   For the function where is any real number, we have       Compute the derivative of each of the following functions.      .       .       .       .        Exponential Rule  Consider a function of the form for some base . This doesn't work like the power rule, but the process of finding the derivative here has some nice simplification.          If , then        Linearity of the Derivative  Another useful property of the derivative is that it is linear. This means that it plays nicely with addition and constant multiplication.    Compute the derivative of the function .       "
},
{
  "id": "notes-week-04-3-2",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand the definition of the derivative and what it represents.    Compute the derivative at a point for various functions.    "
},
{
  "id": "def-def-deriv",
  "level": "2",
  "url": "notes-week-04.html#def-def-deriv",
  "type": "Definition",
  "number": "68",
  "title": "",
  "body": "  Let be a function that is defined on some interval around a point . Then, the derivative of at is computed by   "
},
{
  "id": "notes-week-04-3-4-1-3",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-4-1-3",
  "type": "Example",
  "number": "69",
  "title": "",
  "body": "  Compute the slope of the tangent line to the graph of at the point .   "
},
{
  "id": "notes-week-04-3-5-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-5-1",
  "type": "Example",
  "number": "70",
  "title": "",
  "body": "  Find the slope of the tangent line to the graph of at the point .   "
},
{
  "id": "notes-week-04-3-6-1-3",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-6-1-3",
  "type": "Example",
  "number": "71",
  "title": "",
  "body": "  Assume that a toy car has position given by , where is given in seconds and is in meters. Find the speed of the car at .   "
},
{
  "id": "notes-week-04-3-8-1-2",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-8-1-2",
  "type": "Example",
  "number": "72",
  "title": "",
  "body": "  Find the slope of the tangent line to the graph of at and . Try to use the two different versions of the definition of derivative, one on each of the two points.   "
},
{
  "id": "notes-week-04-3-9-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-9-1",
  "type": "Example",
  "number": "73",
  "title": "",
  "body": "  Find the slope of the tangent line to the graph of the function at and .   "
},
{
  "id": "notes-week-04-3-10-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-10-1",
  "type": "Example",
  "number": "74",
  "title": "",
  "body": "  Find the equation of the tangent line to the graph of at .   "
},
{
  "id": "notes-week-04-3-11-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-3-11-1",
  "type": "Example",
  "number": "75",
  "title": "",
  "body": "  Find the slope of the tangent line to the graph of the function at and a generic for any .   "
},
{
  "id": "notes-week-04-4-2",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand the idea of the derivative as a function and how this shows up in graphs.    Review the different notations for derivatives.    "
},
{
  "id": "notes-week-04-4-3-1-3",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-4-3-1-3",
  "type": "Example",
  "number": "76",
  "title": "",
  "body": "  Find the slope of the tangent line to the graph of the function at and a generic for any .   "
},
{
  "id": "def-deriv-fcn",
  "level": "2",
  "url": "notes-week-04.html#def-deriv-fcn",
  "type": "Definition",
  "number": "77",
  "title": "",
  "body": "  Let be a function. The derivative of is   "
},
{
  "id": "notes-week-04-4-4-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-4-4-1",
  "type": "Example",
  "number": "78",
  "title": "",
  "body": "  Find for .   "
},
{
  "id": "notes-week-04-4-6-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-4-6-1",
  "type": "Example",
  "number": "79",
  "title": "",
  "body": "  If , find .   "
},
{
  "id": "notes-week-04-5-2",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand what can make a function differentiable or not.    Relate a function to the graph of its derivative.    "
},
{
  "id": "def-differentiable",
  "level": "2",
  "url": "notes-week-04.html#def-differentiable",
  "type": "Definition",
  "number": "80",
  "title": "",
  "body": "  Let be a function defined on some interval around a point . We say that is differentiable at if   "
},
{
  "id": "notes-week-04-5-3-1-4",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-5-3-1-4",
  "type": "Example",
  "number": "81",
  "title": "",
  "body": "  Where is differentiable?   "
},
{
  "id": "notes-week-04-5-4-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-5-4-1",
  "type": "Example",
  "number": "82",
  "title": "",
  "body": "  Investigate the differentiability of .   "
},
{
  "id": "notes-week-04-5-7-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-5-7-1",
  "type": "Example",
  "number": "83",
  "title": "",
  "body": "  Consider the graph of the function below. Use it to sketch a graph of .     f(x)=1\/5*x*(x-3)*(x+2)                   "
},
{
  "id": "notes-week-04-5-8-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-5-8-1",
  "type": "Example",
  "number": "84",
  "title": "",
  "body": "  Consider the graph of the function below. Use it to sketch a graph of the continuous function .     a = -3  f(x)=2  g(x) = 1\/2*(4 - (x-1)^2)                      "
},
{
  "id": "notes-week-04-6-2",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Use patterns in the limit computation of derivative to establish derivative rules.    Apply these rules to compute the derivatives of more complicated functions.    "
},
{
  "id": "notes-week-04-6-4-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-6-4-1",
  "type": "Example",
  "number": "85",
  "title": "",
  "body": "  Consider the graph of the function below. Use it to sketch a graph of .     f(x)=1\/5*x*(x-3)*(x+2)                   "
},
{
  "id": "notes-week-04-6-5-1",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-6-5-1",
  "type": "Example",
  "number": "86",
  "title": "",
  "body": "  Consider the graph of the function below. Use it to sketch a graph of the continuous function .     a = -3  f(x)=2  g(x) = 1\/2*(4 - (x-1)^2)                      "
},
{
  "id": "thm-power-rule",
  "level": "2",
  "url": "notes-week-04.html#thm-power-rule",
  "type": "Theorem",
  "number": "87",
  "title": "The Power Rule.",
  "body": " The Power Rule   For the function where is any real number, we have    "
},
{
  "id": "notes-week-04-6-8-2",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-6-8-2",
  "type": "Example",
  "number": "88",
  "title": "",
  "body": "  Compute the derivative of each of the following functions.      .       .       .       .    "
},
{
  "id": "thm-exp-rule",
  "level": "2",
  "url": "notes-week-04.html#thm-exp-rule",
  "type": "Theorem",
  "number": "89",
  "title": "",
  "body": "  If , then    "
},
{
  "id": "notes-week-04-6-11-1-3",
  "level": "2",
  "url": "notes-week-04.html#notes-week-04-6-11-1-3",
  "type": "Example",
  "number": "90",
  "title": "",
  "body": "  Compute the derivative of the function .   "
},
{
  "id": "notes-week-05",
  "level": "1",
  "url": "notes-week-05.html",
  "type": "Section",
  "number": "",
  "title": "Week 5",
  "body": " Week 5   This is an outline of the topics we covered in Week 5, from September 28 to October 2.    Monday 9\/28     Determine short-cut rules for computing derivatives of power and exponential functions.    Compute derivatives using the product rule.       Derivative Rules  Today starts Chapter 3 and our discussion of derivative rules. These are shortcut rules, all of which come from the definition of the derivative, to allow us to compute these derivatives more efficiently.     Where can we start? What kinds of functions should have easy derivatives?     However, if the function is non-linear, we have more work to do.     The Power Rule   For the function where is any real number, we have       Compute the derivative of each of the following functions.      .       .       .       .        Exponential Rule  Consider a function of the form for some base . This doesn't work like the power rule, but the process of finding the derivative here has some nice simplification.          If , then        Linearity of the Derivative  Another useful property of the derivative is that it is linear. This means that it plays nicely with addition and constant multiplication.    Compute the derivative of the function .         Compute the derivative of the function .       Tuesday 9\/29     Compute derivatives using the product rule.    Compute derivatives using the quotient rule.       Product and Quotient Rules  Over the next few classes, we'll be talking about ways to take the simple derivatives that we just learned how to compute and build the derivatives of more complicated functions.       Let and be two functions that are differentiable. Then      Find the derivative of the function .      Why is this the right rule? The book gives a geometric proof, which is pretty good. Here is the more analytic proof: using the definition of the derivative.      Compute the derivative of each of the functions below.      [Do this both by expanding and with the product rule.]                Compute the derivative of each of the functions below.                     The Quotient Rule  Just like products didn't work out so nicely when taking the derivative, quotients also have issues.       Let and be differentiable functions. Then,      Compute the derivative of the function .      Why is this the correct rule? Let's look at the definition of the derivative again.      Compute the derivative of each of the following functions.                      Find the equation of the tangent line to the graph of at .        Find the equation of the tangent line to the graph of at .       Wednesday 9\/30     Review for Test 1       Test 1 Review  Test 1 is on Friday, October 2nd.   50 minute exam in class. Starts at 12:30PM, ends at 1:20PM.    Covers sections 2.1-2.3, 2.5-2.8 in the textbook.    No calculators, phones, or notes.    Make sure you show all your work and use proper notation.         Topic Summary     2.1 - Introduction to limits (tangent and secant lines, velocity)    2.2 - Definition of Limit, one-sided limits, limits that go to infinity.    2.3 - Indeterminate forms (factoring, conjugates)    2.5 - Continuity (making a function continuous, IVT)    2.6 - Horizontal Asymptotes (finding using limits)    2.7 - Definition of the Derivative (formula and computation strategies)    2.8 - Derivative as a function (differentiability, finding )         Review Problems  Where do we want to start?     "
},
{
  "id": "notes-week-05-3-2",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Determine short-cut rules for computing derivatives of power and exponential functions.    Compute derivatives using the product rule.    "
},
{
  "id": "thm-power-rule-2",
  "level": "2",
  "url": "notes-week-05.html#thm-power-rule-2",
  "type": "Theorem",
  "number": "91",
  "title": "The Power Rule.",
  "body": " The Power Rule   For the function where is any real number, we have    "
},
{
  "id": "notes-week-05-3-5-2",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-3-5-2",
  "type": "Example",
  "number": "92",
  "title": "",
  "body": "  Compute the derivative of each of the following functions.      .       .       .       .    "
},
{
  "id": "thm-exp-rule-2",
  "level": "2",
  "url": "notes-week-05.html#thm-exp-rule-2",
  "type": "Theorem",
  "number": "93",
  "title": "",
  "body": "  If , then    "
},
{
  "id": "notes-week-05-3-8-1-3",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-3-8-1-3",
  "type": "Example",
  "number": "94",
  "title": "",
  "body": "  Compute the derivative of the function .   "
},
{
  "id": "notes-week-05-3-9-1",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-3-9-1",
  "type": "Example",
  "number": "95",
  "title": "",
  "body": "  Compute the derivative of the function .   "
},
{
  "id": "notes-week-05-4-2",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Compute derivatives using the product rule.    Compute derivatives using the quotient rule.    "
},
{
  "id": "thm-product-ruld",
  "level": "2",
  "url": "notes-week-05.html#thm-product-ruld",
  "type": "Theorem",
  "number": "96",
  "title": "",
  "body": "  Let and be two functions that are differentiable. Then   "
},
{
  "id": "notes-week-05-4-4-2",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-4-2",
  "type": "Example",
  "number": "97",
  "title": "",
  "body": "  Find the derivative of the function .   "
},
{
  "id": "notes-week-05-4-6-1",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-6-1",
  "type": "Example",
  "number": "98",
  "title": "",
  "body": "  Compute the derivative of each of the functions below.      [Do this both by expanding and with the product rule.]           "
},
{
  "id": "notes-week-05-4-7-1",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-7-1",
  "type": "Example",
  "number": "99",
  "title": "",
  "body": "  Compute the derivative of each of the functions below.                 "
},
{
  "id": "thm-quotient-rule",
  "level": "2",
  "url": "notes-week-05.html#thm-quotient-rule",
  "type": "Theorem",
  "number": "100",
  "title": "",
  "body": "  Let and be differentiable functions. Then,   "
},
{
  "id": "notes-week-05-4-9-2",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-9-2",
  "type": "Example",
  "number": "101",
  "title": "",
  "body": "  Compute the derivative of the function .   "
},
{
  "id": "notes-week-05-4-11-1",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-11-1",
  "type": "Example",
  "number": "102",
  "title": "",
  "body": "  Compute the derivative of each of the following functions.                 "
},
{
  "id": "notes-week-05-4-12-1",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-12-1",
  "type": "Example",
  "number": "103",
  "title": "",
  "body": "  Find the equation of the tangent line to the graph of at .   "
},
{
  "id": "notes-week-05-4-13-1",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-4-13-1",
  "type": "Example",
  "number": "104",
  "title": "",
  "body": "  Find the equation of the tangent line to the graph of at .   "
},
{
  "id": "notes-week-05-5-2",
  "level": "2",
  "url": "notes-week-05.html#notes-week-05-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review for Test 1    "
},
{
  "id": "notes-week-06",
  "level": "1",
  "url": "notes-week-06.html",
  "type": "Section",
  "number": "",
  "title": "Week 6",
  "body": " Week 6   This is an outline of the topics we covered in week 6 of the course, from October 5 to October 9.    Monday 10\/5     Compute the derivatives of trigonometric functions    Introduce the Chain Rule       Trigonometric Derivatives  The next class of functions that we want to find derivatives for are the trigonometric functions. What should the derivative of look like?     f(x) = sin(x)  a = pi\/2            f(x) = sin(x)  a = pi\/2      a = k*pi\/2           f(x) = sin(x)  a = pi\/2                Find the derivative of from the definition of the derivative.      So, our conclusion is that  We can set up the same thing with cosine.      Compute the derivative of each of the following functions.                    What about the other trigonometric functions? How do these relate to and ?      Where does the function have horizontal tangent lines?        Compute for .       Introduction to the Chain Rule    Assume that you are on (or analyzing, if that's not your thing) a roller coaster, and you have two functions:    , which is the position of the car on the track seconds after the ride begins, and     , the height of the roller coaster at each position on the track (measured from the starting position)        How would you determine your height seconds after the start of the ride?      What does measure?      How else could you compute ?     The important take-away here is that when we want to combine rates of change, they often multiply. This is particularly relevant for compositions of functions, which we will see with the Chain Rule starting tomorrow.      Tuesday 10\/6     Understand the formula for the Chain Rule.    Use the Chain Rule to differentiate composite functions.       Composite Functions  Before we get into the actual Chain Rule, let's spend a minute reviewing composition of functions, since that's what the chain rule handles. What does it mean to compose two functions?    If and , what are and ?       The important thing for us in this section will be to recognize a function as a composition of simpler functions. Ideally, simpler functions, each of which we directly know how to differentiate.    For each of the following functions, write them as a composition of (at least) two smaller functions.                            The Chain Rule  Alright, now back to calculus. How can we differentiate these composite functions? Like we discussed briefly last time, we expect the rates of change to multiply in some sense. What does that actually look like?   The Chain Rule   Let be a function so that , or . Then      Find the derivative of the function .         Find the derivative of the function .      Find the derivative of the function .       Special Instances of the Chain Rule  Often, you'll see the chain rule notated in a short-hand way for specific types of functions.      Wednesday 10\/7     Review basic chain rule calculations.    Work through more advanced computations with the Chain Rule.       More on the Chain Rule  Recall the formula for computing derivatives using the Chain Rule from last class:    Find the derivative of the function .         Assume that a mass attached to a spring which is pulled down by 3 and released has position given by the function . In this system, is the rest position of the mass.     Compute the velocity and acceleration of this mass at any time .      What is the maximum velocity of this mass, when does it occur, and where is the mass when this happens?      What is the maximum acceleration of this mass, when does it occur, and where is the mass when this happens?       The chain rule can also be repeated more than once in a given problem.    Compute each of the following derivatives:                     General Exponential Functions  Using the chain rule, we can compute the derivative of general exponential functions of any base.       Compute each of the following derivatives:                     Friday 10\/9     Introduce the ideas behind Implicit Differentiation    Quiz on 3.1-3.3.       Implicit Differentiation  Implicit Differentiation is our first main application of the chain rule. It kind of says what it is in the name: finding the derivative of implicit functions. But what does that mean?    An equation is written in explicit form if       Why might this be useful? Consider the graph of the equation given below     a = 1.5  b =3  x(t) = (a + b*cos(t))*cos(t)  y(t) = (a + b*cos(t))*sin(t)  f(x,y) = (x^2 + y^2 - b*x)^2 - a^2*(x^2 + y^2)                  a = 1.5  b =3  x(t) = (a + b*cos(t))*cos(t)  y(t) = (a + b*cos(t))*sin(t)  f(x,y) = (x^2 + y^2 - b*x)^2 - a^2*(x^2 + y^2)            a = 1.5  b =3  t1 = 1.823  t2 = 2*pi - t1  x(t) = (a + b*cos(t))*cos(t)  y(t) = (a + b*cos(t))*sin(t)  p(t) = (x(t), y(t))  f(x,y) = (x^2 + y^2 - b*x)^2 - a^2*(x^2 + y^2)               Let's look at an easier example to motivate this process.    How would you find the equation of the tangent line to the circle at the point ?     a = 3  b =4  L(x) = -a\/b*(x-a) + b  f(x,y) = x^2 + y^2       (${a}, ${b})           What if we didn't want to do it that way? Or, what if we couldn't solve out for ? What else could we do?       "
},
{
  "id": "notes-week-06-3-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Compute the derivatives of trigonometric functions    Introduce the Chain Rule    "
},
{
  "id": "notes-week-06-3-4-1",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-3-4-1",
  "type": "Example",
  "number": "105",
  "title": "",
  "body": "  Find the derivative of from the definition of the derivative.   "
},
{
  "id": "notes-week-06-3-6-1",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-3-6-1",
  "type": "Example",
  "number": "106",
  "title": "",
  "body": "  Compute the derivative of each of the following functions.                 "
},
{
  "id": "notes-week-06-3-8-1",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-3-8-1",
  "type": "Example",
  "number": "107",
  "title": "",
  "body": "  Where does the function have horizontal tangent lines?   "
},
{
  "id": "notes-week-06-3-9-1",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-3-9-1",
  "type": "Example",
  "number": "108",
  "title": "",
  "body": "  Compute for .   "
},
{
  "id": "notes-week-06-3-10-1-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-3-10-1-2",
  "type": "Example",
  "number": "109",
  "title": "",
  "body": "  Assume that you are on (or analyzing, if that's not your thing) a roller coaster, and you have two functions:    , which is the position of the car on the track seconds after the ride begins, and     , the height of the roller coaster at each position on the track (measured from the starting position)        How would you determine your height seconds after the start of the ride?      What does measure?      How else could you compute ?    "
},
{
  "id": "notes-week-06-4-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand the formula for the Chain Rule.    Use the Chain Rule to differentiate composite functions.    "
},
{
  "id": "notes-week-06-4-3-1-3",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-4-3-1-3",
  "type": "Example",
  "number": "110",
  "title": "",
  "body": "  If and , what are and ?   "
},
{
  "id": "notes-week-06-4-4-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-4-4-2",
  "type": "Example",
  "number": "111",
  "title": "",
  "body": "  For each of the following functions, write them as a composition of (at least) two smaller functions.                        "
},
{
  "id": "thm-chain-rule",
  "level": "2",
  "url": "notes-week-06.html#thm-chain-rule",
  "type": "Theorem",
  "number": "112",
  "title": "The Chain Rule.",
  "body": " The Chain Rule   Let be a function so that , or . Then   "
},
{
  "id": "notes-week-06-4-5-1-4",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-4-5-1-4",
  "type": "Example",
  "number": "113",
  "title": "",
  "body": "  Find the derivative of the function .   "
},
{
  "id": "notes-week-06-4-6-1",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-4-6-1",
  "type": "Example",
  "number": "114",
  "title": "",
  "body": "  Find the derivative of the function .   "
},
{
  "id": "notes-week-06-4-6-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-4-6-2",
  "type": "Example",
  "number": "115",
  "title": "",
  "body": "  Find the derivative of the function .   "
},
{
  "id": "notes-week-06-5-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review basic chain rule calculations.    Work through more advanced computations with the Chain Rule.    "
},
{
  "id": "notes-week-06-5-3-1-3",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-5-3-1-3",
  "type": "Example",
  "number": "116",
  "title": "",
  "body": "  Find the derivative of the function .   "
},
{
  "id": "notes-week-06-5-4-1",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-5-4-1",
  "type": "Example",
  "number": "117",
  "title": "",
  "body": "  Assume that a mass attached to a spring which is pulled down by 3 and released has position given by the function . In this system, is the rest position of the mass.     Compute the velocity and acceleration of this mass at any time .      What is the maximum velocity of this mass, when does it occur, and where is the mass when this happens?      What is the maximum acceleration of this mass, when does it occur, and where is the mass when this happens?    "
},
{
  "id": "notes-week-06-5-5-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-5-5-2",
  "type": "Example",
  "number": "118",
  "title": "",
  "body": "  Compute each of the following derivatives:                 "
},
{
  "id": "notes-week-06-5-7-1",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-5-7-1",
  "type": "Example",
  "number": "119",
  "title": "",
  "body": "  Compute each of the following derivatives:                 "
},
{
  "id": "notes-week-06-6-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Introduce the ideas behind Implicit Differentiation    Quiz on 3.1-3.3.    "
},
{
  "id": "def-implicit",
  "level": "2",
  "url": "notes-week-06.html#def-implicit",
  "type": "Definition",
  "number": "120",
  "title": "",
  "body": "  An equation is written in explicit form if   "
},
{
  "id": "notes-week-06-6-6-2",
  "level": "2",
  "url": "notes-week-06.html#notes-week-06-6-6-2",
  "type": "Example",
  "number": "121",
  "title": "",
  "body": "  How would you find the equation of the tangent line to the circle at the point ?     a = 3  b =4  L(x) = -a\/b*(x-a) + b  f(x,y) = x^2 + y^2       (${a}, ${b})        "
},
{
  "id": "notes-week-07",
  "level": "1",
  "url": "notes-week-07.html",
  "type": "Section",
  "number": "",
  "title": "Week 7",
  "body": " Week 7   This is an outline of the topics we covered in week 7 of the class, from October 12 to October 16.    Wednesday 10\/14     Practice problems using implicit differentiation.    Take second derivatives using implicit differentiation.       Implicit Differentiation  Last class, we began our discussion of implicit differentiation. What was this process?  What is the key computational trick in this process?       Assume that is a function of . Compute each of the following:                                                                Assume that is a function of . Compute each of the following:                                    Find for the implicit function .        Find for the implicit function .        Consider the equation .     Find .      Determine all points on the graph of this equation where the tangent line is horizontal (will not be able to find by hand).      Find .        Friday 10\/16     Apply implicit differentiation to tangent line problems.        Consider the equation .     Find .      Find .        Applications of Implicit Differentiation  As always, the derivative gives us the slope of the tangent line. This means that we can use it to find the equation of the tangent line.    Find the equation of the tangent line to the graph of at the point .         Find the equation of the tangent line to the graph of at the point .        Find all points where the tangent line to is horizontal and vertical.        Find all points on the graph of where the tangent line goes through the point .      "
},
{
  "id": "notes-week-07-3-2",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Practice problems using implicit differentiation.    Take second derivatives using implicit differentiation.    "
},
{
  "id": "notes-week-07-3-4-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-3-4-1",
  "type": "Example",
  "number": "122",
  "title": "",
  "body": "  Assume that is a function of . Compute each of the following:                                                           "
},
{
  "id": "notes-week-07-3-5-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-3-5-1",
  "type": "Example",
  "number": "123",
  "title": "",
  "body": "  Assume that is a function of . Compute each of the following:                               "
},
{
  "id": "notes-week-07-3-6-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-3-6-1",
  "type": "Example",
  "number": "124",
  "title": "",
  "body": "  Find for the implicit function .   "
},
{
  "id": "notes-week-07-3-7-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-3-7-1",
  "type": "Example",
  "number": "125",
  "title": "",
  "body": "  Find for the implicit function .   "
},
{
  "id": "notes-week-07-3-8-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-3-8-1",
  "type": "Example",
  "number": "126",
  "title": "",
  "body": "  Consider the equation .     Find .      Determine all points on the graph of this equation where the tangent line is horizontal (will not be able to find by hand).      Find .    "
},
{
  "id": "notes-week-07-4-2",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Apply implicit differentiation to tangent line problems.    "
},
{
  "id": "notes-week-07-4-3-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-4-3-1",
  "type": "Example",
  "number": "127",
  "title": "",
  "body": "  Consider the equation .     Find .      Find .    "
},
{
  "id": "notes-week-07-4-4-1-3",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-4-4-1-3",
  "type": "Example",
  "number": "128",
  "title": "",
  "body": "  Find the equation of the tangent line to the graph of at the point .   "
},
{
  "id": "notes-week-07-4-5-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-4-5-1",
  "type": "Example",
  "number": "129",
  "title": "",
  "body": "  Find the equation of the tangent line to the graph of at the point .   "
},
{
  "id": "notes-week-07-4-6-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-4-6-1",
  "type": "Example",
  "number": "130",
  "title": "",
  "body": "  Find all points where the tangent line to is horizontal and vertical.   "
},
{
  "id": "notes-week-07-4-7-1",
  "level": "2",
  "url": "notes-week-07.html#notes-week-07-4-7-1",
  "type": "Example",
  "number": "131",
  "title": "",
  "body": "  Find all points on the graph of where the tangent line goes through the point .   "
},
{
  "id": "notes-week-08",
  "level": "1",
  "url": "notes-week-08.html",
  "type": "Section",
  "number": "",
  "title": "Week 8",
  "body": " Week 8   This is an outline of the topics we covered in Week 8 of the course, from October 19 to October 24.    Monday 10\/19     Compute derivatives involving natural log using implicit differentiation.    Explore applications of implicit differentiation.       Applications of Implicit Differentiation    Find all points on the graph of where the tangent line goes through the point .        Derivatives of Inverse Functions  Another main application of implicit differentiation is to finding the derivatives of inverse functions.     So how can we actually use this?      Find the derivative of for any .        Find the derivative of         Find the derivative of         Find the derivative of and .        Find the derivative of .       Inverse Trigonometric Functions  The other kind of function we can apply this to is inverse trigonometric functions.      Tuesday 10\/20     Review definitions of inverse functions.    Discuss the inverse trigonometric functions.    Quiz on 3.4 and 3.5.       Inverse Functions  A function takes an input and gives a single output. There are times where we want to undo this operation, and so we want an inverse function to do that. However, not all functions have inverses. What has to happen in order for there to be an inverse?     So, if we have a one-to-one function, we then have an inverse function. What do we know about it?             How do we find this inverse?    Find the inverse of the function . Verify that these functions are inverses.        Find the inverse of the function . Use this information to find the domain and range of both and .       Explicitly Defined Inverse Functions  There are a few functions that we use regularly that are more complicated than algebraic functions, so they have explicitly defined inverses.  The other common type of explicit inverse functions come from the trigonometric functions.       Find the inverse of the function    Graph of x squared.    f(x)=x^2              Wednesday 10\/21     Compute derivatives of inverse trigonometric functions.    Compute derivatives of logarithms.       Making the Trigonometric Functions Invertible  Like we saw in the last example, sometimes we can make a non-invertible function work like one that is invertible by restricting the domain.    Find a domain on which the function is invertible.   Graph of sine of x.    f(x)=sin(x)                Find domains on which each of the 6 main trigonometric functions are invertible and write out the domain and range of the corresponding inverse functions.    Graph of sine of x.    f(x)=sin(x)      \\sin(x)        Graph of cosine of x.    f(x)=cos(x)      \\cos(x)        Graph of tangent of x.    f(x)=tan(x)      \\tan(x)          Graph of cosecant of x.    f(x)=csc(x)      \\csc(x)        Graph of secant of x.    f(x)=sec(x)      \\sec(x)        Graph of cotangent of x.    f(x)=cot(x)      \\cot(x)             Differentiating the Inverse Trigonometric Functions  Now that we have these inverse functions, we want to differentiate them.    Find the derivative of .        Derivatives of Inverse Trigonometric Functions    Find the derivatives of and .       What can we do for the other trigonometric functions?      Find the derivative of .      Find the derivative of .        Find the derivative for each of the functions below.                             Find the derivative for each of the functions below.                            Friday 10\/23     Explore applications of derivatives in nature    Solve motion problems using the derivative.       Derivatives in Nature  When thinking about applications of the derivative to physical\/real-world problems, the overarching theme is that the derivative is the rate of change of a function.      Motion Problems    Assume that the position of a remote-controlled car is given by over the time interval .     Where is the car at ?      Where is the car at ?      Find the velocity of the car at .      When is the car at rest? Moving forward?      How would you compute the total distance traveled over the interval ?      What is the acceleration at ?      Graph the position, velocity, and acceleration.      When is the car speeding up? Slowing down?        This type of information can also be learned directly from a graph of either position or velocity.    Consider a particle whose position is given by the graph below.     f1(x) = sin(pi*x\/2)  f2(x) = 1  f3(x) = cos(pi*(x-3)\/2)  f4(x) = -1\/2*(cos( pi*(x-5)\/2)+1)               When is the particle moving forward?      When is the particle moving backwards?      When is the particle moving at rest?      When is the particle speeding up?      When is the particle slowing down?         Consider a particle whose velocity is given by the graph below.     f1(x) = sin(pi*x\/2)  f2(x) = -1  f3(x) = -cos(pi*(x-5)\/2)  f4(x) = 1\/2*(cos( pi*(x-7)\/2)+1)               When is the particle moving forward?      When is the particle moving backwards?      When is the particle moving at rest?      When is the particle speeding up?      When is the particle slowing down?       "
},
{
  "id": "notes-week-08-3-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Compute derivatives involving natural log using implicit differentiation.    Explore applications of implicit differentiation.    "
},
{
  "id": "notes-week-08-3-3-1-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-3-3-1-2",
  "type": "Example",
  "number": "132",
  "title": "",
  "body": "  Find all points on the graph of where the tangent line goes through the point .   "
},
{
  "id": "notes-week-08-3-6-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-3-6-1",
  "type": "Example",
  "number": "133",
  "title": "",
  "body": "  Find the derivative of for any .   "
},
{
  "id": "notes-week-08-3-7-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-3-7-1",
  "type": "Example",
  "number": "134",
  "title": "",
  "body": "  Find the derivative of    "
},
{
  "id": "notes-week-08-3-8-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-3-8-1",
  "type": "Example",
  "number": "135",
  "title": "",
  "body": "  Find the derivative of    "
},
{
  "id": "notes-week-08-3-9-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-3-9-1",
  "type": "Example",
  "number": "136",
  "title": "",
  "body": "  Find the derivative of and .   "
},
{
  "id": "notes-week-08-3-10-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-3-10-1",
  "type": "Example",
  "number": "137",
  "title": "",
  "body": "  Find the derivative of .   "
},
{
  "id": "notes-week-08-4-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review definitions of inverse functions.    Discuss the inverse trigonometric functions.    Quiz on 3.4 and 3.5.    "
},
{
  "id": "notes-week-08-4-3-1-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-4-3-1-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "inverse function "
},
{
  "id": "notes-week-08-4-5-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-4-5-2",
  "type": "Example",
  "number": "138",
  "title": "",
  "body": "  Find the inverse of the function . Verify that these functions are inverses.   "
},
{
  "id": "notes-week-08-4-6-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-4-6-1",
  "type": "Example",
  "number": "139",
  "title": "",
  "body": "  Find the inverse of the function . Use this information to find the domain and range of both and .   "
},
{
  "id": "notes-week-08-4-8-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-4-8-1",
  "type": "Example",
  "number": "140",
  "title": "",
  "body": "  Find the inverse of the function    Graph of x squared.    f(x)=x^2          "
},
{
  "id": "notes-week-08-5-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Compute derivatives of inverse trigonometric functions.    Compute derivatives of logarithms.    "
},
{
  "id": "notes-week-08-5-3-1-3",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-3-1-3",
  "type": "Example",
  "number": "141",
  "title": "",
  "body": "  Find a domain on which the function is invertible.   Graph of sine of x.    f(x)=sin(x)          "
},
{
  "id": "notes-week-08-5-4-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-4-1",
  "type": "Example",
  "number": "142",
  "title": "",
  "body": "  Find domains on which each of the 6 main trigonometric functions are invertible and write out the domain and range of the corresponding inverse functions.    Graph of sine of x.    f(x)=sin(x)      \\sin(x)        Graph of cosine of x.    f(x)=cos(x)      \\cos(x)        Graph of tangent of x.    f(x)=tan(x)      \\tan(x)          Graph of cosecant of x.    f(x)=csc(x)      \\csc(x)        Graph of secant of x.    f(x)=sec(x)      \\sec(x)        Graph of cotangent of x.    f(x)=cot(x)      \\cot(x)         "
},
{
  "id": "notes-week-08-5-5-1-3",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-5-1-3",
  "type": "Example",
  "number": "143",
  "title": "",
  "body": "  Find the derivative of .   "
},
{
  "id": "notes-week-08-5-6-1-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-6-1-2",
  "type": "Example",
  "number": "144",
  "title": "",
  "body": "  Find the derivatives of and .   "
},
{
  "id": "notes-week-08-5-8-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-8-1",
  "type": "Example",
  "number": "145",
  "title": "",
  "body": "  Find the derivative of .   "
},
{
  "id": "notes-week-08-5-8-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-8-2",
  "type": "Example",
  "number": "146",
  "title": "",
  "body": "  Find the derivative of .   "
},
{
  "id": "notes-week-08-5-9-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-9-1",
  "type": "Example",
  "number": "147",
  "title": "",
  "body": "  Find the derivative for each of the functions below.                        "
},
{
  "id": "notes-week-08-5-10-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-5-10-1",
  "type": "Example",
  "number": "148",
  "title": "",
  "body": "  Find the derivative for each of the functions below.                        "
},
{
  "id": "notes-week-08-6-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Explore applications of derivatives in nature    Solve motion problems using the derivative.    "
},
{
  "id": "notes-week-08-6-4-1-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-6-4-1-2",
  "type": "Example",
  "number": "149",
  "title": "",
  "body": "  Assume that the position of a remote-controlled car is given by over the time interval .     Where is the car at ?      Where is the car at ?      Find the velocity of the car at .      When is the car at rest? Moving forward?      How would you compute the total distance traveled over the interval ?      What is the acceleration at ?      Graph the position, velocity, and acceleration.      When is the car speeding up? Slowing down?    "
},
{
  "id": "notes-week-08-6-5-2",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-6-5-2",
  "type": "Example",
  "number": "150",
  "title": "",
  "body": "  Consider a particle whose position is given by the graph below.     f1(x) = sin(pi*x\/2)  f2(x) = 1  f3(x) = cos(pi*(x-3)\/2)  f4(x) = -1\/2*(cos( pi*(x-5)\/2)+1)               When is the particle moving forward?      When is the particle moving backwards?      When is the particle moving at rest?      When is the particle speeding up?      When is the particle slowing down?    "
},
{
  "id": "notes-week-08-6-6-1",
  "level": "2",
  "url": "notes-week-08.html#notes-week-08-6-6-1",
  "type": "Example",
  "number": "151",
  "title": "",
  "body": "  Consider a particle whose velocity is given by the graph below.     f1(x) = sin(pi*x\/2)  f2(x) = -1  f3(x) = -cos(pi*(x-5)\/2)  f4(x) = 1\/2*(cos( pi*(x-7)\/2)+1)               When is the particle moving forward?      When is the particle moving backwards?      When is the particle moving at rest?      When is the particle speeding up?      When is the particle slowing down?    "
},
{
  "id": "notes-week-09",
  "level": "1",
  "url": "notes-week-09.html",
  "type": "Section",
  "number": "",
  "title": "Week 9",
  "body": " Week 9   This is an outline of the topics we covered in week 9 of the course, from October 26 to October 30.    Monday 10\/26     Discuss applications of the derivative in nature.    Review derivative formulas from the past few classes.        A ball is thrown upward from the top of a building. The position of the ball is given by where is in feet above the ground and is in seconds.     When does the ball reach its maximum height, and what is this height?      How fast is the ball moving when it hits the ground?        Other Applications  There are many more applications to a variety of fields, and the book has many of them in it. As always, the theme is that the derivative is used to represent a rate of change.    Let be a function that represents the temperature of a metal rod inches from the end. What does represent?      Let be the volume of a sphere as a function of its radius. Compute and explain the physical interpretation of .         Assume that for two subjects that you're trying to learn about, and represents the fraction of the material you remember days after last studying it. If , which of the two classes should you be more concerned about? What do these derivatives represent physically?       Derivatives of Inverse Functions  Over the last few classes, we used implicit differentiation to find the derivative of inverse functions. What did that process look like?     What were the resulting formulas that we got out of this process?      Find the derivative of and for any with .        Find the derivative for each of the functions below.                            Tuesday 10\/27     Understand related rates as an application of the Chain Rule.    Solve related rates problems.       Related Rates  Related rates is one of our first applications of the derivative. These problems generally look something like this:    You are blowing up a spherical balloon. Air is going into the balloon ar a rate of 12 . How fast is the radius increasing when the radius is 4 ?            You are blowing up a spherical balloon. Air is going into the balloon at a rate of 12 . How fast is the radius increasing when the radius is 4 ?      What is the overall idea of related rates problems, and how do you solve them?      A 13 long ladder is leaning against a wall. The base of the ladder is sliding away from the wall at a rate of 3 . How fast is the top of the ladder falling down the wall when the base of the ladder is 5 away from the base of the wall?       Wednesday 10\/28     Continue practicing related rates problems.       Related Rates part 2  What was the overall process of solving related rates problems?       As part of a movie scene, a spotlight is lowered straight down at a rate of 2 . As it does, it shines on an 8 tall monster costume that is 4 from directly below the spotlight. When the spotlight is 20 off the ground, how fast is the length of the monster costume's shadow increasing?        Water is flowing into a circular conical tank with the point facing downwards. The full tank has radius 5 and height 8 , and the water is flowing in at a rate of 6 . How fast is the height of water in the tank changing when the height is 3 ?       Friday 10\/30     Understand tangent lines as linear approximations.    Quiz on 3.6 and 3.7.       Linear Approximation  We started off the whole discussion of derivatives talking about tangent lines. The point was that we wanted to find a line that had the \"same slope\" as the curve.     So, if we have the differentiable function , what is the equation of its tangent line at the point ?       Linear Approximation says that        Use linear approximation to approximate the value of .        Use linear approximation to approximate the value of .       Differentials and Error  A differential is a small change in a variable. So for , the differential is a small change in . With this, we can define which should be a small change in . How can we see that?       Assume that a sphere is made of radius 5 with error of 0.3 . What is the expected error in the volume of the sphere?      "
},
{
  "id": "notes-week-09-3-2",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Discuss applications of the derivative in nature.    Review derivative formulas from the past few classes.    "
},
{
  "id": "notes-week-09-3-3-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-3-3-1",
  "type": "Example",
  "number": "152",
  "title": "",
  "body": "  A ball is thrown upward from the top of a building. The position of the ball is given by where is in feet above the ground and is in seconds.     When does the ball reach its maximum height, and what is this height?      How fast is the ball moving when it hits the ground?    "
},
{
  "id": "notes-week-09-3-4-1-3",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-3-4-1-3",
  "type": "Example",
  "number": "153",
  "title": "",
  "body": "  Let be a function that represents the temperature of a metal rod inches from the end. What does represent?   "
},
{
  "id": "notes-week-09-3-4-1-4",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-3-4-1-4",
  "type": "Example",
  "number": "154",
  "title": "",
  "body": "  Let be the volume of a sphere as a function of its radius. Compute and explain the physical interpretation of .   "
},
{
  "id": "notes-week-09-3-5-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-3-5-1",
  "type": "Example",
  "number": "155",
  "title": "",
  "body": "  Assume that for two subjects that you're trying to learn about, and represents the fraction of the material you remember days after last studying it. If , which of the two classes should you be more concerned about? What do these derivatives represent physically?   "
},
{
  "id": "notes-week-09-3-8-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-3-8-1",
  "type": "Example",
  "number": "156",
  "title": "",
  "body": "  Find the derivative of and for any with .   "
},
{
  "id": "notes-week-09-3-9-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-3-9-1",
  "type": "Example",
  "number": "157",
  "title": "",
  "body": "  Find the derivative for each of the functions below.                        "
},
{
  "id": "notes-week-09-4-2",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand related rates as an application of the Chain Rule.    Solve related rates problems.    "
},
{
  "id": "notes-week-09-4-3-1-3",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-4-3-1-3",
  "type": "Example",
  "number": "158",
  "title": "",
  "body": "  You are blowing up a spherical balloon. Air is going into the balloon ar a rate of 12 . How fast is the radius increasing when the radius is 4 ?   "
},
{
  "id": "notes-week-09-4-4-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-4-4-1",
  "type": "Example",
  "number": "159",
  "title": "",
  "body": "  You are blowing up a spherical balloon. Air is going into the balloon at a rate of 12 . How fast is the radius increasing when the radius is 4 ?   "
},
{
  "id": "notes-week-09-4-6-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-4-6-1",
  "type": "Example",
  "number": "160",
  "title": "",
  "body": "  A 13 long ladder is leaning against a wall. The base of the ladder is sliding away from the wall at a rate of 3 . How fast is the top of the ladder falling down the wall when the base of the ladder is 5 away from the base of the wall?   "
},
{
  "id": "notes-week-09-5-2",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Continue practicing related rates problems.    "
},
{
  "id": "notes-week-09-5-4-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-5-4-1",
  "type": "Example",
  "number": "161",
  "title": "",
  "body": "  As part of a movie scene, a spotlight is lowered straight down at a rate of 2 . As it does, it shines on an 8 tall monster costume that is 4 from directly below the spotlight. When the spotlight is 20 off the ground, how fast is the length of the monster costume's shadow increasing?   "
},
{
  "id": "notes-week-09-5-5-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-5-5-1",
  "type": "Example",
  "number": "162",
  "title": "",
  "body": "  Water is flowing into a circular conical tank with the point facing downwards. The full tank has radius 5 and height 8 , and the water is flowing in at a rate of 6 . How fast is the height of water in the tank changing when the height is 3 ?   "
},
{
  "id": "notes-week-09-6-2",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand tangent lines as linear approximations.    Quiz on 3.6 and 3.7.    "
},
{
  "id": "def-linear-approximation",
  "level": "2",
  "url": "notes-week-09.html#def-linear-approximation",
  "type": "Definition",
  "number": "163",
  "title": "",
  "body": "   Linear Approximation says that   "
},
{
  "id": "notes-week-09-6-6-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-6-6-1",
  "type": "Example",
  "number": "164",
  "title": "",
  "body": "  Use linear approximation to approximate the value of .   "
},
{
  "id": "notes-week-09-6-7-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-6-7-1",
  "type": "Example",
  "number": "165",
  "title": "",
  "body": "  Use linear approximation to approximate the value of .   "
},
{
  "id": "notes-week-09-6-9-1",
  "level": "2",
  "url": "notes-week-09.html#notes-week-09-6-9-1",
  "type": "Example",
  "number": "166",
  "title": "",
  "body": "  Assume that a sphere is made of radius 5 with error of 0.3 . What is the expected error in the volume of the sphere?   "
},
{
  "id": "notes-week-10",
  "level": "1",
  "url": "notes-week-10.html",
  "type": "Section",
  "number": "",
  "title": "Week 10",
  "body": " Week 10   This is an outline of the topics we covered in Week 10 of the course, from November 2 to November 6.    Monday 11\/2     Group presentations on Related Rates.    Wrap-up Linear Approximation.    Start L'Hospital's Rule.       Related Rates  Today is group presentation day! Each group (or at least someone from each group) will come up to present their problem. The worksheet, where you are turning in all of Part 1, and the particular problem your group did from Part 2, is due on Wednesday.      Linear Approximation and Differentials  A differential is a small change in a variable. So for , the differential is a small change in . With this, we can define which should be a small change in . How can we see that?       Assume that a sphere is made of radius 5 with error of 0.3 . What is the expected error in the volume of the sphere?       L'Hospital's Rule  For one of our first applications of the derivative, we will return to limits.    Evaluate each of the following limits:      .       .       .        Recall the definition of the derivative.   L'Hospital's Rule   Let and be differentiable functions so that        Evaluate .       Wednesday 11\/4     Apply L'Hospital's Rule in a variety of scenarios.    Understand when L'Hospital's Rule does and does not apply.       L'Hospital's Rule  Last time, we introduced L'Hospital's Rule as a method for computing specific indeterminate limits.   L'Hospital's Rule   Let and be differentiable functions so that         The Rayleigh-Jeans law for black-body radiation of wavelength is . Factoring in quantum mechanics gives Planck's law for radiation as . What happens to Planck's radiation as ? What about as ?        The entropy or uncertainty of a probabilistic experiment is computed as the sum over all outcomes of , where is the probability of the outcome happening. What is the uncertainty if ? What about if it is zero? Can we see this from the entropy?      There are some important remarks on using L'Hospital's Rule:      Evaluate each of the following.      .       .       .         Compute the following limit using L'Hopital's Rule. .        Compute the following limit using L'Hopital's Rule. .        Compute the following limit using L'Hopital's Rule. .      Compute the following limit using L'Hopital's Rule. .       Other Indeterminate Forms  So far, we have seen and as indeterminate forms and how to use L'Hospital's rule to solve them. However, there are several other indeterminate forms:      Indeterminate Products  An indeterminate product is one of the form . What can we do here?     Compute .        Compute each of the limits using L'Hospital's Rule.      .       .        Indeterminate Differences  Indeterminate Differences are of the form .    Compute .         Compute .       Indeterminate Powers  There are several forms of indeterminate powers: , , . How can we get the issue out of the exponent?       Compute the limit .        Compute the limit .       Friday 11\/6     Understand the Mean Value Theorem in terms of average and instantaneous velocity.    Apply the Mean Value Theorem to analyze functions.       Indeterminate Differences  Indeterminate Differences are of the form .    Compute .        The Mean Value Theorem  The next portion of this course is all about how we can use the derivative to analyze functions.     The Mean Value Theorem allows us to discuss the general behavior of a function given information about the derivative. It also has a fairly intuitive statement in terms of velocity.   The Mean Value Theorem   Let be a function defined on an interval so that        Determine if the function satifies the conditions of the Mean Value Theorem on the interval . If so, find the value of that is guaranteed to exist by this theorem.      "
},
{
  "id": "notes-week-10-3-2",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Group presentations on Related Rates.    Wrap-up Linear Approximation.    Start L'Hospital's Rule.    "
},
{
  "id": "notes-week-10-3-5-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-3-5-1",
  "type": "Example",
  "number": "167",
  "title": "",
  "body": "  Assume that a sphere is made of radius 5 with error of 0.3 . What is the expected error in the volume of the sphere?   "
},
{
  "id": "notes-week-10-3-6-1-3",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-3-6-1-3",
  "type": "Example",
  "number": "168",
  "title": "",
  "body": "  Evaluate each of the following limits:      .       .       .    "
},
{
  "id": "thm-Lhospital-rule",
  "level": "2",
  "url": "notes-week-10.html#thm-Lhospital-rule",
  "type": "Theorem",
  "number": "169",
  "title": "L’Hospital’s Rule.",
  "body": " L'Hospital's Rule   Let and be differentiable functions so that   "
},
{
  "id": "notes-week-10-3-8-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-3-8-1",
  "type": "Example",
  "number": "170",
  "title": "",
  "body": "  Evaluate .   "
},
{
  "id": "notes-week-10-4-2",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Apply L'Hospital's Rule in a variety of scenarios.    Understand when L'Hospital's Rule does and does not apply.    "
},
{
  "id": "thm-Lhospital-rule-two",
  "level": "2",
  "url": "notes-week-10.html#thm-Lhospital-rule-two",
  "type": "Theorem",
  "number": "171",
  "title": "L’Hospital’s Rule.",
  "body": " L'Hospital's Rule   Let and be differentiable functions so that   "
},
{
  "id": "notes-week-10-4-4-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-4-1",
  "type": "Example",
  "number": "172",
  "title": "",
  "body": "  The Rayleigh-Jeans law for black-body radiation of wavelength is . Factoring in quantum mechanics gives Planck's law for radiation as . What happens to Planck's radiation as ? What about as ?   "
},
{
  "id": "notes-week-10-4-5-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-5-1",
  "type": "Example",
  "number": "173",
  "title": "",
  "body": "  The entropy or uncertainty of a probabilistic experiment is computed as the sum over all outcomes of , where is the probability of the outcome happening. What is the uncertainty if ? What about if it is zero? Can we see this from the entropy?   "
},
{
  "id": "notes-week-10-4-7-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-7-1",
  "type": "Example",
  "number": "174",
  "title": "",
  "body": "  Evaluate each of the following.      .       .       .    "
},
{
  "id": "notes-week-10-4-8-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-8-1",
  "type": "Example",
  "number": "175",
  "title": "",
  "body": "  Compute the following limit using L'Hopital's Rule. .   "
},
{
  "id": "notes-week-10-4-9-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-9-1",
  "type": "Example",
  "number": "176",
  "title": "",
  "body": "  Compute the following limit using L'Hopital's Rule. .   "
},
{
  "id": "notes-week-10-4-10-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-10-1",
  "type": "Example",
  "number": "177",
  "title": "",
  "body": "  Compute the following limit using L'Hopital's Rule. .   "
},
{
  "id": "notes-week-10-4-10-2",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-10-2",
  "type": "Example",
  "number": "178",
  "title": "",
  "body": "  Compute the following limit using L'Hopital's Rule. .   "
},
{
  "id": "notes-week-10-4-12-2",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-12-2",
  "type": "Example",
  "number": "179",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-10-4-13-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-13-1",
  "type": "Example",
  "number": "180",
  "title": "",
  "body": "  Compute each of the limits using L'Hospital's Rule.      .       .    "
},
{
  "id": "notes-week-10-4-14-1-3",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-14-1-3",
  "type": "Example",
  "number": "181",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-10-4-15-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-15-1",
  "type": "Example",
  "number": "182",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-10-4-17-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-17-1",
  "type": "Example",
  "number": "183",
  "title": "",
  "body": "  Compute the limit .   "
},
{
  "id": "notes-week-10-4-18-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-4-18-1",
  "type": "Example",
  "number": "184",
  "title": "",
  "body": "  Compute the limit .   "
},
{
  "id": "notes-week-10-5-2",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand the Mean Value Theorem in terms of average and instantaneous velocity.    Apply the Mean Value Theorem to analyze functions.    "
},
{
  "id": "notes-week-10-5-3-1-3",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-5-3-1-3",
  "type": "Example",
  "number": "185",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "thm-mvt",
  "level": "2",
  "url": "notes-week-10.html#thm-mvt",
  "type": "Theorem",
  "number": "186",
  "title": "The Mean Value Theorem.",
  "body": " The Mean Value Theorem   Let be a function defined on an interval so that   "
},
{
  "id": "notes-week-10-5-6-1",
  "level": "2",
  "url": "notes-week-10.html#notes-week-10-5-6-1",
  "type": "Example",
  "number": "187",
  "title": "",
  "body": "  Determine if the function satifies the conditions of the Mean Value Theorem on the interval . If so, find the value of that is guaranteed to exist by this theorem.   "
},
{
  "id": "notes-week-11",
  "level": "1",
  "url": "notes-week-11.html",
  "type": "Section",
  "number": "",
  "title": "Week 11",
  "body": " Week 11   This is an outline of the topics we covered in Week 11 of the course, from November 9 to November 13.    Monday 11\/9     Understand applications of the Mean Value Theorem    Find maximum and minimum values of functions using the derivative.       The Mean Value Theorem  Recall the Mean Value Theorem from last class:      Consquences of the Mean Value Theorem  There are a lot of useful consequences of the Mean Value Theorem, since it allows us to tie the derivative to function values.    Let be a function that is continuous on and differentiable on . If on ,      Let and be a functions that are continuous on and differentiable on . If on ,        Increasing and Decreasing Functions  The other main application of the Mean Value Theorem is to analyzing increasing and decreasing functions.    Let be a function defined on an interval . We say that is         Let be a function that is continuous on and differentiable on . If on ,       Max and Min Values of Functions  The next application we want to analyze is finding the maximum and minimum values of functions.     So, what are we looking for here? We're looking for the biggest and smallest values that takes on over an interval.    Let be a function defined on some interval and be some point in .         Let be a function defined on some interval and be some point in .        Consider the graph of the function given below:   Graph of a polynomial.    f(x)=3*x^5-15*x^4-55*x^3 + 225*x^2         Identify any absolute and local maximum\/minimum values on .      For simpler examples, we can look at and .       Let be a function defined on . If      That theorem tells us that there will be a maximum and minimum value in specific situations, but it gives us no way to actually find these points.    If is a local maximum or minimum value for and           Find the absolute maximum and minimum values of the function on .        Find the absolute maximum and minimum values of the function on .       Tuesday 11\/10     Find absolute maxima and minima of functions on closed intervals using Calculus.    Use the derivative to determine when a function is increasing and decreasing.    Use the second derivative to analyze the shape of a graph.       Absolute Maximum and Minimum Values    Find the critical points of the function .       So, what does the full process of solving one of these problems look like?      Find the absolute maximum and minimum values of the function on .        Find the absolute maximum and minimum values of the function on .        Find the absolute maximum and minimum values of the function on .       Derivatives and the Shape of a Graph  Now, we want to use the derivative to help us analyze the shape of a graph. We looked at one part of this last time.       Find all intervals where the function is increasing and decreasing.       Sign Charts  Our main tool in this process is the sign chart, which you may have seen previously. What is this process?       Make the sign chart for the function .        Make the sign chart for the function .      If we want to use this to talk about functions increasing or decreasing, we want the sign chart for , not for .    Use a sign chart to determine where the function is increasing and decreasing.       Wednesday 11\/11     Review for Exam 2       Exam 2 Topics  Exam 2 is coming up on Friday, November 13. It covers:   Section 3.1: Basic derivative formulas (powers, exponential, sum, difference)    Section 3.2: Product and Quotient Rules    Section 3.3: Derivatives of Trigonometric Functions    Section 3.4: Chain Rule    Section 3.5: Implicit Differentiation    Section 3.6: Derivatives of Inverse Functions (ln, inverse trig, exponential with non-e base)    Section 3.7: Derivatives in Nature (velocity and motion problems)    Section 3.9: Related Rates    Section 3.10: Linear Approximation    Section 4.4: L'Hospital's Rule     You should expect all of the derivative rules to be combined together. The problem will likely say something like Take the derivative of this function and you'll need to know how to handle it from there.      Exam Review  Where do we want to start?     "
},
{
  "id": "notes-week-11-3-2",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand applications of the Mean Value Theorem    Find maximum and minimum values of functions using the derivative.    "
},
{
  "id": "cor-constant-deriv",
  "level": "2",
  "url": "notes-week-11.html#cor-constant-deriv",
  "type": "Corollary",
  "number": "188",
  "title": "",
  "body": "  Let be a function that is continuous on and differentiable on . If on ,   "
},
{
  "id": "cor-same-deriv",
  "level": "2",
  "url": "notes-week-11.html#cor-same-deriv",
  "type": "Corollary",
  "number": "189",
  "title": "",
  "body": "  Let and be a functions that are continuous on and differentiable on . If on ,   "
},
{
  "id": "def-inc-dec-fcns",
  "level": "2",
  "url": "notes-week-11.html#def-inc-dec-fcns",
  "type": "Definition",
  "number": "190",
  "title": "",
  "body": "  Let be a function defined on an interval . We say that is   "
},
{
  "id": "cor-inc-dec-mvt",
  "level": "2",
  "url": "notes-week-11.html#cor-inc-dec-mvt",
  "type": "Corollary",
  "number": "191",
  "title": "",
  "body": "  Let be a function that is continuous on and differentiable on . If on ,   "
},
{
  "id": "def-extreme-values",
  "level": "2",
  "url": "notes-week-11.html#def-extreme-values",
  "type": "Definition",
  "number": "192",
  "title": "",
  "body": "  Let be a function defined on some interval and be some point in .   "
},
{
  "id": "def-local-extreme-values",
  "level": "2",
  "url": "notes-week-11.html#def-local-extreme-values",
  "type": "Definition",
  "number": "193",
  "title": "",
  "body": "  Let be a function defined on some interval and be some point in .   "
},
{
  "id": "notes-week-11-3-9-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-3-9-1",
  "type": "Example",
  "number": "194",
  "title": "",
  "body": "  Consider the graph of the function given below:   Graph of a polynomial.    f(x)=3*x^5-15*x^4-55*x^3 + 225*x^2         Identify any absolute and local maximum\/minimum values on .   "
},
{
  "id": "thm-extreme-vales",
  "level": "2",
  "url": "notes-week-11.html#thm-extreme-vales",
  "type": "Theorem",
  "number": "195",
  "title": "",
  "body": "  Let be a function defined on . If   "
},
{
  "id": "thm-fermat-extreme",
  "level": "2",
  "url": "notes-week-11.html#thm-fermat-extreme",
  "type": "Theorem",
  "number": "196",
  "title": "",
  "body": "  If is a local maximum or minimum value for and   "
},
{
  "id": "notes-week-11-3-12-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-3-12-1",
  "type": "Example",
  "number": "197",
  "title": "",
  "body": "  Find the absolute maximum and minimum values of the function on .   "
},
{
  "id": "notes-week-11-3-13-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-3-13-1",
  "type": "Example",
  "number": "198",
  "title": "",
  "body": "  Find the absolute maximum and minimum values of the function on .   "
},
{
  "id": "notes-week-11-4-2",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Find absolute maxima and minima of functions on closed intervals using Calculus.    Use the derivative to determine when a function is increasing and decreasing.    Use the second derivative to analyze the shape of a graph.    "
},
{
  "id": "notes-week-11-4-3-1-2",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-3-1-2",
  "type": "Example",
  "number": "199",
  "title": "",
  "body": "  Find the critical points of the function .   "
},
{
  "id": "notes-week-11-4-5-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-5-1",
  "type": "Example",
  "number": "200",
  "title": "",
  "body": "  Find the absolute maximum and minimum values of the function on .   "
},
{
  "id": "notes-week-11-4-6-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-6-1",
  "type": "Example",
  "number": "201",
  "title": "",
  "body": "  Find the absolute maximum and minimum values of the function on .   "
},
{
  "id": "notes-week-11-4-7-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-7-1",
  "type": "Example",
  "number": "202",
  "title": "",
  "body": "  Find the absolute maximum and minimum values of the function on .   "
},
{
  "id": "notes-week-11-4-9-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-9-1",
  "type": "Example",
  "number": "203",
  "title": "",
  "body": "  Find all intervals where the function is increasing and decreasing.   "
},
{
  "id": "notes-week-11-4-11-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-11-1",
  "type": "Example",
  "number": "204",
  "title": "",
  "body": "  Make the sign chart for the function .   "
},
{
  "id": "notes-week-11-4-12-1",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-12-1",
  "type": "Example",
  "number": "205",
  "title": "",
  "body": "  Make the sign chart for the function .   "
},
{
  "id": "notes-week-11-4-13-2",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-4-13-2",
  "type": "Example",
  "number": "206",
  "title": "",
  "body": "  Use a sign chart to determine where the function is increasing and decreasing.   "
},
{
  "id": "notes-week-11-5-2",
  "level": "2",
  "url": "notes-week-11.html#notes-week-11-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review for Exam 2    "
},
{
  "id": "notes-week-12",
  "level": "1",
  "url": "notes-week-12.html",
  "type": "Section",
  "number": "",
  "title": "Week 12",
  "body": " Week 12   This is an outline of the topics we covered in Week 12 of the course, from November 16 to 20.    Monday 11\/16     Analyze functions to determine when they are increasing\/decreasing and concave up\/down.    Use the first and second derivative test to determine if a critical point is a local maximum or minimum.    Find inflection points of a graph.       Function Behaviors using the Derivative  We saw last class that we can use the first derivative to determine where a function is increasing and decreasing.    Determine the intervals of increase and decrease for function .        The First Derivative Test  The first derivative test is a way to determine if a critical point is a local maximum or local minimum without plugging in values. How does our function have to be set up to get a local maximum?       Use the first derivative test to determine if the critical points of are local maxima or minima.       The Second Derivative  If measures the rate of change of the function , what does measure?      Test for Concavity  How do we know if a function is concave up or concave down?     So, given a function, how can we determine where it is concave up and concave down?      Consider the function .     Create a sign chart for , , and .      Determine on which intervals is increasing.      Determine on which intervals is decreasing.      Find and classify any local maxima or minima of .      Determine on which intervals is concave up.      Determine on which intervals is concave down.         Consider the function .     Create a sign chart for , , and .      Determine on which intervals is increasing.      Determine on which intervals is decreasing.      Find and classify any local maxima or minima of .      Determine on which intervals is concave up.      Determine on which intervals is concave down.        Inflection Points  Inflection points somewhat play the role of critical points but for the second derivative. However, for these, we do want to guarantee a change in concavity.      Second Derivative Test  We can also use the second derivative to help us analyze critical points to see if they are local maxima or minima.       Find all critical points, inflection points, and use the second derivative test to analyze the critical points of .       Summary  So, what have we learned and done so far?      Tuesday 11\/17     Define inflection point and learn how to use the second derivative test.    Sketch graphs of functions from derivative information.       Inflection Points  Inflection points somewhat play the role of critical points but for the second derivative. However, for these, we do want to guarantee a change in concavity.      Second Derivative Test  We can also use the second derivative to help us analyze critical points to see if they are local maxima or minima.       Find all critical points, inflection points, and use the second derivative test to analyze the critical points of .       Graph Sketching  So, what have we learned and done so far?      Shape of Graphs  The derivative tells us information about the graph of a function. What does that look like in terms of actual pictures?           f'(x) \\gt 0   f'(x)  <  0   f''(x) \\gt 0   f''(x)  \\lt  0                f'(x) = 0   f'(x) DNE  Local Max  Local Min          Other Things to Consider  Two other things to take into consideration when trying to plot graphs: Domain and Asymptotes.           \\displaystyle \\lim_{x\\rightarrow a^+} f(x) = \\infty   \\displaystyle \\lim_{x\\rightarrow a^+} f(x) = -\\infty   \\displaystyle \\lim_{x\\rightarrow a^-} f(x)   = \\infty   \\displaystyle \\lim_{x\\rightarrow a^-} f(x)   = -\\infty            Use Calculus techniques to sketch the graph of the function .      Graph Sketching Organizer   f(x) =   f'(x) =   f''(x) =    f'    f''     Domain   X-intercepts   Y-intercepts   Vertical Asymptotes   Horizontal Asymptotes   Increasing   Decreasing   Local Max and Mins   Concave Up   Concave Down   Inflection Points                      Split Problems  While it is good to know the entire process of sketching one of these graphs, you may also see these problems presented in two separate parts.    Let be the function whose formula and first two derivatives are given below: .     Find all critical points of and determine if they are local maxima or local minima.      Find all intervals where is increasing.      Find all inflection points of .      Find all intervals where is concave down.       Sketch a graph of a function that satifies all of the following properties.              and .         Sign chart of    Sign Chart for f prime    numPts = 2  locs = [-5, 3]  vals = ['-3', '3']  valMarks = ['UND', 'ZERO']  signs = ['+', '+', '-']  signs_loc = (-7, 0, 5)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}        Sign chart of    Sign Chart for f double prime    numPts = 2  locs = [-5, 5]  vals = ['-3', '6']  valMarks = ['UND', 'ZERO']  signs = ['+', '-', '+']  signs_loc = (-7, 0, 7)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}               Wednesday 11\/18     Understand optimization problems as an application of finding the max and min value of functions.    Set up and solve optimization problems using Calculus.       Graph Sketching Review    Sketch a graph of a function that satifies all of the following properties.              and .         Sign chart of    Sign Chart for f prime    numPts = 2  locs = [-5, 3]  vals = ['-3', '3']  valMarks = ['UND', 'ZERO']  signs = ['+', '+', '-']  signs_loc = (-7, 0, 5)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}        Sign chart of    Sign Chart for f double prime    numPts = 2  locs = [-5, 5]  vals = ['-3', '6']  valMarks = ['UND', 'ZERO']  signs = ['+', '-', '+']  signs_loc = (-7, 0, 7)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}                        Optimization  Thinking outside of the mathematics context, what does it mean to optimize something?  How do we formulate this idea mathematically?       Find the maximum value of the function on the interval .        Find the maximum possible product of two non-negative numbers whose sum is .       Optimization Process  How can we summarize the process of applied optimization?       Find the dimensions of the rectangle with perimeter 80 feet that has the maximum area.       Friday 11\/20     Compute antiderivatives of common functions.    Relate antiderivatives to differential equations and motion problems.       Antiderivatives  What might we mean by the antiderivative of a function?     How do general antiderivatives relate to each other? How could you determine which of them you actually want?      Find the general antiderivative of each of the following functions.                           , for any .               Antidifferentiation Formulas  This means we can develop antidifferentiation formulas based on all of the differentiation formulas that we had previously. It's just all of them written backwards.      Differential Equations  The idea of antidifferentiation ties directly to differential equations, which is the idea of solving an equation that involves a derivative.    If and , find the function .        Motion Problems  The same ideas apply to motion problems.    Assume that the acceleration of an object is a constant . If the object is thrown upward with initial velocity from initial height , find a formula for the height of the object as a function of time.       "
},
{
  "id": "notes-week-12-3-2",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Analyze functions to determine when they are increasing\/decreasing and concave up\/down.    Use the first and second derivative test to determine if a critical point is a local maximum or minimum.    Find inflection points of a graph.    "
},
{
  "id": "notes-week-12-3-3-1-3",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-3-3-1-3",
  "type": "Example",
  "number": "207",
  "title": "",
  "body": "  Determine the intervals of increase and decrease for function .   "
},
{
  "id": "notes-week-12-3-5-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-3-5-1",
  "type": "Example",
  "number": "208",
  "title": "",
  "body": "  Use the first derivative test to determine if the critical points of are local maxima or minima.   "
},
{
  "id": "notes-week-12-3-9-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-3-9-1",
  "type": "Example",
  "number": "209",
  "title": "",
  "body": "  Consider the function .     Create a sign chart for , , and .      Determine on which intervals is increasing.      Determine on which intervals is decreasing.      Find and classify any local maxima or minima of .      Determine on which intervals is concave up.      Determine on which intervals is concave down.    "
},
{
  "id": "notes-week-12-3-10-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-3-10-1",
  "type": "Example",
  "number": "210",
  "title": "",
  "body": "  Consider the function .     Create a sign chart for , , and .      Determine on which intervals is increasing.      Determine on which intervals is decreasing.      Find and classify any local maxima or minima of .      Determine on which intervals is concave up.      Determine on which intervals is concave down.    "
},
{
  "id": "notes-week-12-3-13-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-3-13-1",
  "type": "Example",
  "number": "211",
  "title": "",
  "body": "  Find all critical points, inflection points, and use the second derivative test to analyze the critical points of .   "
},
{
  "id": "notes-week-12-4-2",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Define inflection point and learn how to use the second derivative test.    Sketch graphs of functions from derivative information.    "
},
{
  "id": "notes-week-12-4-5-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-4-5-1",
  "type": "Example",
  "number": "212",
  "title": "",
  "body": "  Find all critical points, inflection points, and use the second derivative test to analyze the critical points of .   "
},
{
  "id": "notes-week-12-4-9-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-4-9-1",
  "type": "Example",
  "number": "213",
  "title": "",
  "body": "  Use Calculus techniques to sketch the graph of the function .      Graph Sketching Organizer   f(x) =   f'(x) =   f''(x) =    f'    f''     Domain   X-intercepts   Y-intercepts   Vertical Asymptotes   Horizontal Asymptotes   Increasing   Decreasing   Local Max and Mins   Concave Up   Concave Down   Inflection Points       "
},
{
  "id": "notes-week-12-4-11-1-3",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-4-11-1-3",
  "type": "Checkpoint",
  "number": "214",
  "title": "",
  "body": "  Let be the function whose formula and first two derivatives are given below: .     Find all critical points of and determine if they are local maxima or local minima.      Find all intervals where is increasing.      Find all inflection points of .      Find all intervals where is concave down.    "
},
{
  "id": "notes-week-12-4-11-1-4",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-4-11-1-4",
  "type": "Checkpoint",
  "number": "215",
  "title": "",
  "body": "  Sketch a graph of a function that satifies all of the following properties.              and .         Sign chart of    Sign Chart for f prime    numPts = 2  locs = [-5, 3]  vals = ['-3', '3']  valMarks = ['UND', 'ZERO']  signs = ['+', '+', '-']  signs_loc = (-7, 0, 5)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}        Sign chart of    Sign Chart for f double prime    numPts = 2  locs = [-5, 5]  vals = ['-3', '6']  valMarks = ['UND', 'ZERO']  signs = ['+', '-', '+']  signs_loc = (-7, 0, 7)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}          "
},
{
  "id": "notes-week-12-5-2",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand optimization problems as an application of finding the max and min value of functions.    Set up and solve optimization problems using Calculus.    "
},
{
  "id": "notes-week-12-5-3-1-2",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-5-3-1-2",
  "type": "Checkpoint",
  "number": "216",
  "title": "",
  "body": "  Sketch a graph of a function that satifies all of the following properties.              and .         Sign chart of    Sign Chart for f prime    numPts = 2  locs = [-5, 3]  vals = ['-3', '3']  valMarks = ['UND', 'ZERO']  signs = ['+', '+', '-']  signs_loc = (-7, 0, 5)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}        Sign chart of    Sign Chart for f double prime    numPts = 2  locs = [-5, 5]  vals = ['-3', '6']  valMarks = ['UND', 'ZERO']  signs = ['+', '-', '+']  signs_loc = (-7, 0, 7)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}          "
},
{
  "id": "notes-week-12-5-5-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-5-5-1",
  "type": "Example",
  "number": "217",
  "title": "",
  "body": "  Find the maximum value of the function on the interval .   "
},
{
  "id": "notes-week-12-5-6-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-5-6-1",
  "type": "Example",
  "number": "218",
  "title": "",
  "body": "  Find the maximum possible product of two non-negative numbers whose sum is .   "
},
{
  "id": "notes-week-12-5-8-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-5-8-1",
  "type": "Example",
  "number": "219",
  "title": "",
  "body": "  Find the dimensions of the rectangle with perimeter 80 feet that has the maximum area.   "
},
{
  "id": "notes-week-12-6-2",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Compute antiderivatives of common functions.    Relate antiderivatives to differential equations and motion problems.    "
},
{
  "id": "notes-week-12-6-5-1",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-6-5-1",
  "type": "Example",
  "number": "220",
  "title": "",
  "body": "  Find the general antiderivative of each of the following functions.                           , for any .           "
},
{
  "id": "notes-week-12-6-7-1-3",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-6-7-1-3",
  "type": "Example",
  "number": "221",
  "title": "",
  "body": "  If and , find the function .   "
},
{
  "id": "notes-week-12-6-8-1-3",
  "level": "2",
  "url": "notes-week-12.html#notes-week-12-6-8-1-3",
  "type": "Example",
  "number": "222",
  "title": "",
  "body": "  Assume that the acceleration of an object is a constant . If the object is thrown upward with initial velocity from initial height , find a formula for the height of the object as a function of time.   "
},
{
  "id": "notes-week-13",
  "level": "1",
  "url": "notes-week-13.html",
  "type": "Section",
  "number": "",
  "title": "Week 13",
  "body": " Week 13   This is an outline of the topics we covered in Week 13 of the course, from November 23 to November 27.    Monday 11\/23     Review the process of optimization.    Solve more optimization problems.    Solve optimization problems on open intervals.       Optimization Problems    Find the dimensions of the rectangle with perimeter 80 feet that has the maximum area.         Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a straight river, so the side that is adjacent to the river does not to be fenced. If Farmer Brown has 150 of fencing, what are the dimensions of the largest pen (by area) that can be made?        Find the area of the largest rectangle that can be inscribed above the -axis and below the graph of .        Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 10 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 80 of fencing, what are the dimensions of the largest pen (by area) that can be made?        Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 50 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 80 of fencing, what are the dimensions of the largest pen (by area) that can be made?        Find the point on the graph of that minimizes the distance to the point .        Find the radius and height of a cylindrical can that will minimze the amount of material needed to build it given that the can must hold a volume of 54\\pi .         I want to build a rectangular display case to be mounted on the wall. The front should be made of glass, which costs $5 per square foot. The sides will be made of wood, costing $1 per square foot, and the back will be reinforced at a cost of $2 per square foot. Assume that I need the display case to be exactly 2 feet deep. What are the dimensions of the largest case (by volume) that I can make with $240?        You want to build a rectangular, open-topped box out of a sheet of metal by cutting away the corners and folding up the sides. What is the volume of the largest box you can build if the initial sheet of metal is 5 inches by 8 inches?        I am standing on the beach, right on the edge of the water, and want to reach a buoy out in the water. The edge of the water is a straight line, and the buoy is 24 out in the water and 40 down the shore. If I can run at a rate of 13 and can swim at a rate of 5 , how far should I run down the shore before jumping in the water to get to the buoy in the minimum amount of time?       Tuesday 11\/24     Approximate areas under graphs using rectangles and Riemann Sums.    Understand how to compute the actual area under a curve as a limit of these sums.       Areas Under Curves  For the rest of the semester, we will be dealing with a different topic that, it turns out, isn't all that different after all.       Approximate the area under the graph of over the interval .      With all of that, we can write a general formula for how to compute these sums and approximate the area under a curve.      Approximate the area under the graph of over the interval using a right Riemann sum with 3 rectangles.        Approximate the area under the graph of on using a left Riemann sum with 4 rectangles. Compare this to the actual area. Does this comparison make sense if you draw a sketch of the situation?       Sigma Notation  A common way of working with these sums is to use Sigma Notation . This is a short-hand way of writing a large sum.    Evaluate .         Write out a sum to approximate the area under the graph of on using a right Riemann sum with 8 rectangles.       Physical Applications  We can also think about this type of sum in terms of velocity and distance.      Exact Area  These are all approximations to the area. How do we get the actual area under the curve?       Set up a limit and sum to determine the area under the graph of over the interval .      "
},
{
  "id": "notes-week-13-3-2",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review the process of optimization.    Solve more optimization problems.    Solve optimization problems on open intervals.    "
},
{
  "id": "notes-week-13-3-3-1-2",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-3-1-2",
  "type": "Example",
  "number": "223",
  "title": "",
  "body": "  Find the dimensions of the rectangle with perimeter 80 feet that has the maximum area.   "
},
{
  "id": "notes-week-13-3-4-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-4-1",
  "type": "Example",
  "number": "224",
  "title": "",
  "body": "  Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a straight river, so the side that is adjacent to the river does not to be fenced. If Farmer Brown has 150 of fencing, what are the dimensions of the largest pen (by area) that can be made?   "
},
{
  "id": "notes-week-13-3-5-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-5-1",
  "type": "Example",
  "number": "225",
  "title": "",
  "body": "  Find the area of the largest rectangle that can be inscribed above the -axis and below the graph of .   "
},
{
  "id": "notes-week-13-3-6-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-6-1",
  "type": "Example",
  "number": "226",
  "title": "",
  "body": "  Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 10 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 80 of fencing, what are the dimensions of the largest pen (by area) that can be made?   "
},
{
  "id": "notes-week-13-3-7-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-7-1",
  "type": "Example",
  "number": "227",
  "title": "",
  "body": "  Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 50 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 80 of fencing, what are the dimensions of the largest pen (by area) that can be made?   "
},
{
  "id": "notes-week-13-3-8-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-8-1",
  "type": "Example",
  "number": "228",
  "title": "",
  "body": "  Find the point on the graph of that minimizes the distance to the point .   "
},
{
  "id": "notes-week-13-3-9-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-9-1",
  "type": "Example",
  "number": "229",
  "title": "",
  "body": "  Find the radius and height of a cylindrical can that will minimze the amount of material needed to build it given that the can must hold a volume of 54\\pi .    "
},
{
  "id": "notes-week-13-3-10-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-10-1",
  "type": "Example",
  "number": "230",
  "title": "",
  "body": "  I want to build a rectangular display case to be mounted on the wall. The front should be made of glass, which costs $5 per square foot. The sides will be made of wood, costing $1 per square foot, and the back will be reinforced at a cost of $2 per square foot. Assume that I need the display case to be exactly 2 feet deep. What are the dimensions of the largest case (by volume) that I can make with $240?   "
},
{
  "id": "notes-week-13-3-11-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-11-1",
  "type": "Example",
  "number": "231",
  "title": "",
  "body": "  You want to build a rectangular, open-topped box out of a sheet of metal by cutting away the corners and folding up the sides. What is the volume of the largest box you can build if the initial sheet of metal is 5 inches by 8 inches?   "
},
{
  "id": "notes-week-13-3-12-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-3-12-1",
  "type": "Example",
  "number": "232",
  "title": "",
  "body": "  I am standing on the beach, right on the edge of the water, and want to reach a buoy out in the water. The edge of the water is a straight line, and the buoy is 24 out in the water and 40 down the shore. If I can run at a rate of 13 and can swim at a rate of 5 , how far should I run down the shore before jumping in the water to get to the buoy in the minimum amount of time?   "
},
{
  "id": "notes-week-13-4-2",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Approximate areas under graphs using rectangles and Riemann Sums.    Understand how to compute the actual area under a curve as a limit of these sums.    "
},
{
  "id": "notes-week-13-4-4-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-4-4-1",
  "type": "Example",
  "number": "233",
  "title": "",
  "body": "  Approximate the area under the graph of over the interval .   "
},
{
  "id": "notes-week-13-4-6-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-4-6-1",
  "type": "Example",
  "number": "234",
  "title": "",
  "body": "  Approximate the area under the graph of over the interval using a right Riemann sum with 3 rectangles.   "
},
{
  "id": "notes-week-13-4-7-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-4-7-1",
  "type": "Example",
  "number": "235",
  "title": "",
  "body": "  Approximate the area under the graph of on using a left Riemann sum with 4 rectangles. Compare this to the actual area. Does this comparison make sense if you draw a sketch of the situation?   "
},
{
  "id": "notes-week-13-4-8-1-3",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-4-8-1-3",
  "type": "Example",
  "number": "236",
  "title": "",
  "body": "  Evaluate .   "
},
{
  "id": "notes-week-13-4-9-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-4-9-1",
  "type": "Example",
  "number": "237",
  "title": "",
  "body": "  Write out a sum to approximate the area under the graph of on using a right Riemann sum with 8 rectangles.   "
},
{
  "id": "notes-week-13-4-12-1",
  "level": "2",
  "url": "notes-week-13.html#notes-week-13-4-12-1",
  "type": "Example",
  "number": "238",
  "title": "",
  "body": "  Set up a limit and sum to determine the area under the graph of over the interval .   "
},
{
  "id": "notes-week-14",
  "level": "1",
  "url": "notes-week-14.html",
  "type": "Section",
  "number": "",
  "title": "Week 14",
  "body": " Week 14   This is an outline of the topics we covered in Week 14 of the semester, from November 30 to December 4.    Monday 11\/30     Define the definite integral as a limit of sums of areas of rectangles.    Establish properties of definite integrals by representing them as areas under a curve.       Areas Under Curves  Last time, we started discussing approximating areas under curves using sums of rectangles.       Write out a sum to approximate the area under the graph of on using a right Riemann sum with 8 rectangles.       Physical Applications  We can also think about this type of sum in terms of velocity and distance.      General Formula for Riemann Sums  If we tie all of these together, what can we get for a general formula for this situation? We will look at the simplest case where we always take equally spaced rectangles and right endpoints for height.      Exact Area  These are all approximations to the area. How do we get the actual area under the curve?       Set up a limit and sum to determine the area under the graph of over the interval .       The Definite Integral  Since this limit and sum are so useful, we give them a different symbol and name.    The defininte integral of the function over is       Some important facts about the definite integral:      Let the graph of be given in the graph below. Compute .     g(x) = -2*x  h(x)=-sqrt(1-(x-1)^2)  f(x)=x-2                Properties of the Definite Integral  All of these properties can be proven from the definition, but it's much easier to think about them in terms of areas.         Tuesday 12\/1     Express properties of definite integrals in terms of areas.    Use limits to evaluate definite integrals.       The Definite Integral  Recall the definition and notation of the definite integral from last class:       Compute each of the following.                     Properties involving Bounds of Integrations  These next properties involve changing the limits of integration.       If and , find .        If , and , find .       Comparison Properties  The last properties come from the fact that a taller function will contain a larger area under it.       Estimate the integral .        Find a lower and upper bound for .       Properties of Sums  In order to use limits of sums to evaluate definite integrals (which we will only be doing today, more on that tomorrow), we need some properties of sums and sigma notation. All of these come from the fact that sigma notation is just addition.       Wednesday 12\/2     Understand the fundamental theorem of calculus in terms of areas and antiderivatives.    Compute the derivatives of integral functions using the fundamental theorem of calculus.       The Fundamental Theorem of Calculus  Today we get to what I think of as the capstone of Calculus 1: The Fundamental Theorem of Calculus. At its core, this theorem ties together the two main operations of the course: areas under curves and slopes of tangent lines.      The Area Function  Let be a continuous function on an interval and define .       Consider the graph of the function drawn below            Define by . Find , , , and .      Since this is a function, we can think about taking its derivative. If we do, something miraculous happens.   The Fundamental Theorem of Calculus, Part 1   Let be a function that is continuous on . Define .      Why should this be true? We're taking a derivative, so we should look at that derivative from the definition.    In Leibniz notation, this theorem says that .    Compute each of the following derivatives                      Compute the following derivative: .       Fundamental Theorem Part 2  The second part of the fundamental theorem saves us from all of the issues of needing to use limits and Riemann Sums to find areas under curves.    If is a continuous function on , then          Why should this theorem be true?      Compute .        Find the area under the graph of between and .        Find the area under one hump of the graph of .        Complete each of the following using the Fundamental Theorems of Calculus.     Find for .      Find the net area contained between the graph of and the -axis over the interval . Does your answer make sense based on what this graph looks like?        Friday 12\/4     Discuss the conceptual implications of the Fundamental Theorem of Calculus    Apply these ideas to motion problems.    Quiz on Optimization and Riemann Sums.       Idea of the FTC  The Fundamental Theorems of Calculus formalize the connection between derivatives and integrals. Expressed in a slightly different way from yesterday, they say that:     How does this idea apply to motion problems?      Assume that the horizontal velocity of a drone is given by . Determine the net displacement of the drone between and , as well as the distance traveled over this same time range.        Compute .       Review for Quiz  Today's quiz is on Optimization and Riemann Sums to approximate areas.     "
},
{
  "id": "notes-week-14-3-2",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Define the definite integral as a limit of sums of areas of rectangles.    Establish properties of definite integrals by representing them as areas under a curve.    "
},
{
  "id": "notes-week-14-3-4-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-3-4-1",
  "type": "Example",
  "number": "239",
  "title": "",
  "body": "  Write out a sum to approximate the area under the graph of on using a right Riemann sum with 8 rectangles.   "
},
{
  "id": "notes-week-14-3-8-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-3-8-1",
  "type": "Example",
  "number": "240",
  "title": "",
  "body": "  Set up a limit and sum to determine the area under the graph of over the interval .   "
},
{
  "id": "def-definite-integral",
  "level": "2",
  "url": "notes-week-14.html#def-definite-integral",
  "type": "Definition",
  "number": "241",
  "title": "",
  "body": "  The defininte integral of the function over is   "
},
{
  "id": "notes-week-14-3-11-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-3-11-1",
  "type": "Example",
  "number": "242",
  "title": "",
  "body": "  Let the graph of be given in the graph below. Compute .     g(x) = -2*x  h(x)=-sqrt(1-(x-1)^2)  f(x)=x-2            "
},
{
  "id": "notes-week-14-4-2",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Express properties of definite integrals in terms of areas.    Use limits to evaluate definite integrals.    "
},
{
  "id": "notes-week-14-4-4-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-4-4-1",
  "type": "Example",
  "number": "243",
  "title": "",
  "body": "  Compute each of the following.                 "
},
{
  "id": "notes-week-14-4-6-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-4-6-1",
  "type": "Example",
  "number": "244",
  "title": "",
  "body": "  If and , find .   "
},
{
  "id": "notes-week-14-4-7-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-4-7-1",
  "type": "Example",
  "number": "245",
  "title": "",
  "body": "  If , and , find .   "
},
{
  "id": "notes-week-14-4-9-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-4-9-1",
  "type": "Example",
  "number": "246",
  "title": "",
  "body": "  Estimate the integral .   "
},
{
  "id": "notes-week-14-4-10-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-4-10-1",
  "type": "Example",
  "number": "247",
  "title": "",
  "body": "  Find a lower and upper bound for .   "
},
{
  "id": "notes-week-14-5-2",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand the fundamental theorem of calculus in terms of areas and antiderivatives.    Compute the derivatives of integral functions using the fundamental theorem of calculus.    "
},
{
  "id": "notes-week-14-5-5-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-5-1",
  "type": "Example",
  "number": "248",
  "title": "",
  "body": "  Consider the graph of the function drawn below            Define by . Find , , , and .   "
},
{
  "id": "thm-FTC-Part-One",
  "level": "2",
  "url": "notes-week-14.html#thm-FTC-Part-One",
  "type": "Theorem",
  "number": "249",
  "title": "The Fundamental Theorem of Calculus, Part 1.",
  "body": " The Fundamental Theorem of Calculus, Part 1   Let be a function that is continuous on . Define .   "
},
{
  "id": "notes-week-14-5-8-2",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-8-2",
  "type": "Example",
  "number": "250",
  "title": "",
  "body": "  Compute each of the following derivatives                 "
},
{
  "id": "notes-week-14-5-9-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-9-1",
  "type": "Example",
  "number": "251",
  "title": "",
  "body": "  Compute the following derivative: .   "
},
{
  "id": "thm-FTC-Part-Two",
  "level": "2",
  "url": "notes-week-14.html#thm-FTC-Part-Two",
  "type": "Theorem",
  "number": "252",
  "title": "",
  "body": "  If is a continuous function on , then   "
},
{
  "id": "notes-week-14-5-12-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-12-1",
  "type": "Example",
  "number": "253",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-14-5-13-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-13-1",
  "type": "Example",
  "number": "254",
  "title": "",
  "body": "  Find the area under the graph of between and .   "
},
{
  "id": "notes-week-14-5-14-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-14-1",
  "type": "Example",
  "number": "255",
  "title": "",
  "body": "  Find the area under one hump of the graph of .   "
},
{
  "id": "notes-week-14-5-15-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-5-15-1",
  "type": "Example",
  "number": "256",
  "title": "",
  "body": "  Complete each of the following using the Fundamental Theorems of Calculus.     Find for .      Find the net area contained between the graph of and the -axis over the interval . Does your answer make sense based on what this graph looks like?    "
},
{
  "id": "notes-week-14-6-2",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-6-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Discuss the conceptual implications of the Fundamental Theorem of Calculus    Apply these ideas to motion problems.    Quiz on Optimization and Riemann Sums.    "
},
{
  "id": "notes-week-14-6-5-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-6-5-1",
  "type": "Example",
  "number": "257",
  "title": "",
  "body": "  Assume that the horizontal velocity of a drone is given by . Determine the net displacement of the drone between and , as well as the distance traveled over this same time range.   "
},
{
  "id": "notes-week-14-6-6-1",
  "level": "2",
  "url": "notes-week-14.html#notes-week-14-6-6-1",
  "type": "Example",
  "number": "258",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-15",
  "level": "1",
  "url": "notes-week-15.html",
  "type": "Section",
  "number": "",
  "title": "Week 15",
  "body": " Week 15   This is an outline of the topics we covered in Week 15 of the semester, from December 7 to 11.    Monday 12\/7     Review the Fundamental Theorem of Calculus    Apply the theorem in a variety of scenarios.       The Fundamental Theorem of Calculus  What were the two parts of this theorem that we discussed last week?       Complete each of the following using the Fundamental Theorems of Calculus.     Find for .      Find the net area contained between the graph of and the -axis over the interval . Does your answer make sense based on what this graph looks like?       Next, we'll move on to a worksheet addressing these topics.     Tuesday 12\/8     Understand indefinite integrals as another definition of antiderivative.    Compute various indefinite integrals.    Solve net change problems using integrals.       Indefinite Integrals  We've been dealing a lot with antiderivatives lately, so we need a better way to notate them. This gives rise to the idea of the indefinite integral .     So, instead of saying antiderivative , we will often say indefinite integral and notate them using the integral notation with no bounds.      Compute each of the following                      Compute         Compute each of the following                      Compute .       Net Change  We discussed before how the second part of the FTC lets us talk about the net change in a function.       The amount of product from a chemical reaction in a mixture increases at a rate of for where is in minutes. How much of the product was added to the mixture between and minutes after the start of the reaction?       Wednesday 12\/9     Review for Exam 3.       Exam 3 Topics  Exam 3 is on Friday, December 11. It covers the following topics.   Maximum and Minimum of functions (Section 4.1)    Mean Value Theorem (Section 4.2)    Increasing\/Decreasing Functions and Concavity (Section 4.3)    Graph Sketching (Section 4.3, 4.5)    Applied Optimization (Section 4.7)    Antiderivatives (Section 4.9)    Areas under curves as sums of rectangles (Section 5.1)    Definite Integrals to compute areas under curves (Section 5.2)    The Fundamental Theorem of Calculus (Section 5.3)    Indefinite Integrals and Net Change Problems (Section 5.4)            Review Problems  Where do we want to start with the review?        "
},
{
  "id": "notes-week-15-3-2",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review the Fundamental Theorem of Calculus    Apply the theorem in a variety of scenarios.    "
},
{
  "id": "notes-week-15-3-4-1",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-3-4-1",
  "type": "Example",
  "number": "259",
  "title": "",
  "body": "  Complete each of the following using the Fundamental Theorems of Calculus.     Find for .      Find the net area contained between the graph of and the -axis over the interval . Does your answer make sense based on what this graph looks like?    "
},
{
  "id": "notes-week-15-4-2",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-4-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Understand indefinite integrals as another definition of antiderivative.    Compute various indefinite integrals.    Solve net change problems using integrals.    "
},
{
  "id": "notes-week-15-4-5-1",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-4-5-1",
  "type": "Example",
  "number": "260",
  "title": "",
  "body": "  Compute each of the following                 "
},
{
  "id": "notes-week-15-4-6-1",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-4-6-1",
  "type": "Example",
  "number": "261",
  "title": "",
  "body": "  Compute    "
},
{
  "id": "notes-week-15-4-7-1",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-4-7-1",
  "type": "Example",
  "number": "262",
  "title": "",
  "body": "  Compute each of the following                 "
},
{
  "id": "notes-week-15-4-8-1",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-4-8-1",
  "type": "Example",
  "number": "263",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "notes-week-15-4-10-1",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-4-10-1",
  "type": "Example",
  "number": "264",
  "title": "",
  "body": "  The amount of product from a chemical reaction in a mixture increases at a rate of for where is in minutes. How much of the product was added to the mixture between and minutes after the start of the reaction?   "
},
{
  "id": "notes-week-15-5-2",
  "level": "2",
  "url": "notes-week-15.html#notes-week-15-5-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Review for Exam 3.    "
},
{
  "id": "notes-week-16",
  "level": "1",
  "url": "notes-week-16.html",
  "type": "Section",
  "number": "",
  "title": "Week 16",
  "body": " Week 16   This is an outline of the topics we covered in Week 16 of the semester, from December 14 to December 18.    Monday 12\/14     Preview of Integration Techniques.    Begin Review for Final Exam.       Preview of What's Next  We've seen how antiderivatives are harder because all we have are the standard formulas with no real way to combine them. What can we do for more complicated functions?      Final Exam Information  The final exam is scheduled for Friday, December 18.   Location: 1109 Science Hall    Time: 10:15 AM - 12:15 PM    Arrive no later than 10 AM.    Bring your ID Card\/One Card and whatever you want to write with.    You must receive at least a 50% on the exam to pass the class.            Final Exam Topics  We've covered a lot of ground this semester.   Chapter 2: Limits (Definition, indeterminate forms, asymptotes of functions, definition of derivative)    Chapter 3: Derivatives (Short cut rules, Product and Quotient, Chain Rule, Implicit Differentiation, Related Rates)    Chapter 4: Applications of Derivatives (L'Hospital, Graph Sketching, Optimization)    Chapter 5: Integrals (Area under curves, FTC, Definite and Indefinite Integrals, Net Change)             You are designing a poster to be displayed. Rules state that the poster must have a 2 white margin on the top and bottom, and a 1 white margin on the left and right sides. The printed area of the poster must be 50 . Find the dimensions (width and height) of the printed area to minimize the area of the entire poster once the margin is included. In the image below, the shaded area is the printed area of the poster.        h  w  h  w   1   1   1   1   2   2   2   2     h+4     h+4     w+2     w+2            Let be defined by the graph given below.     f1(x) = (x-2)^2 - 1  f2(x) = 3*cos(pi*(x-7)\/2)           Define , where is defined for .     Compute .      On what intervals is increasing?       On what intervals is concave down?        Review  Where do we want to start?        "
},
{
  "id": "notes-week-16-3-2",
  "level": "2",
  "url": "notes-week-16.html#notes-week-16-3-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   Preview of Integration Techniques.    Begin Review for Final Exam.    "
},
{
  "id": "notes-week-16-3-6-1",
  "level": "2",
  "url": "notes-week-16.html#notes-week-16-3-6-1",
  "type": "Example",
  "number": "265",
  "title": "",
  "body": "  You are designing a poster to be displayed. Rules state that the poster must have a 2 white margin on the top and bottom, and a 1 white margin on the left and right sides. The printed area of the poster must be 50 . Find the dimensions (width and height) of the printed area to minimize the area of the entire poster once the margin is included. In the image below, the shaded area is the printed area of the poster.        h  w  h  w   1   1   1   1   2   2   2   2     h+4     h+4     w+2     w+2       "
},
{
  "id": "notes-week-16-3-7-1",
  "level": "2",
  "url": "notes-week-16.html#notes-week-16-3-7-1",
  "type": "Example",
  "number": "266",
  "title": "",
  "body": "  Let be defined by the graph given below.     f1(x) = (x-2)^2 - 1  f2(x) = 3*cos(pi*(x-7)\/2)           Define , where is defined for .     Compute .      On what intervals is increasing?       On what intervals is concave down?    "
},
{
  "id": "wksht-sine-x-over-x",
  "level": "1",
  "url": "wksht-sine-x-over-x.html",
  "type": "Worksheet",
  "number": "",
  "title": "Limit of Sine x over x",
  "body": " Limit of Sine x over x       Dates  Assigned Date: September 1, 2026  Due Date: September 8, 2026    Objective  In this activity, we'll explore the special limit using the area of the unit circle.    Helpful Fact  There is a formula for the area of a triangle when you know two adjacent sides and the angle between them: .         What is the area of the unit circle? (Yes, it is that easy.)           We can try to approximate this area by cutting the circle into triangles. This diagram cuts the unit circle into four triangles and then pulls one of the triangles out independently. For this partition of the circle:     Find the angle .      Find the area of one of the triangles.      Find the total area of all 4 triangles put together.        n=4           1    1    \\theta           Now, we'll do the same thing again with 6 triangles.  For this partition of the circle:     Find the angle .      Find the area of one of the triangles.      Find the total area of all 6 triangles put together.        n=6           1    1    \\theta           Finally, to generalize this, we want to assume we have some large number of triangles. All of your answers below will involve .  For this partition of the circle:     Find the angle .      Find the area of one of the triangles.      Find the total area of all triangles put together.        n=12           1    1    \\theta          Now, to put all of this together. Ideally, if we keep taking more and more triangles, we get an area that is closer and closer to that of the circle. You should be able to see that in the images above. Therefore, if we take our expression above and take the limit as goes to infinity, we should get the area of the circle. Write out what this says.      To make this match with what we saw in the book, we make one more change. Let so that . Plug this in to your previous answer and manipulate to get the special limit mentioned at the top of this worksheet.    "
},
{
  "id": "wksht-sine-x-over-x-3",
  "level": "2",
  "url": "wksht-sine-x-over-x.html#wksht-sine-x-over-x-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  What is the area of the unit circle? (Yes, it is that easy.)       "
},
{
  "id": "wksht-sine-x-over-x-4-1",
  "level": "2",
  "url": "wksht-sine-x-over-x.html#wksht-sine-x-over-x-4-1",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  We can try to approximate this area by cutting the circle into triangles. This diagram cuts the unit circle into four triangles and then pulls one of the triangles out independently. For this partition of the circle:     Find the angle .      Find the area of one of the triangles.      Find the total area of all 4 triangles put together.    "
},
{
  "id": "wksht-sine-x-over-x-5-1",
  "level": "2",
  "url": "wksht-sine-x-over-x.html#wksht-sine-x-over-x-5-1",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Now, we'll do the same thing again with 6 triangles.  For this partition of the circle:     Find the angle .      Find the area of one of the triangles.      Find the total area of all 6 triangles put together.    "
},
{
  "id": "wksht-sine-x-over-x-6-1",
  "level": "2",
  "url": "wksht-sine-x-over-x.html#wksht-sine-x-over-x-6-1",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Finally, to generalize this, we want to assume we have some large number of triangles. All of your answers below will involve .  For this partition of the circle:     Find the angle .      Find the area of one of the triangles.      Find the total area of all triangles put together.    "
},
{
  "id": "wksht-sine-x-over-x-7",
  "level": "2",
  "url": "wksht-sine-x-over-x.html#wksht-sine-x-over-x-7",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Now, to put all of this together. Ideally, if we keep taking more and more triangles, we get an area that is closer and closer to that of the circle. You should be able to see that in the images above. Therefore, if we take our expression above and take the limit as goes to infinity, we should get the area of the circle. Write out what this says.   "
},
{
  "id": "wksht-sine-x-over-x-8",
  "level": "2",
  "url": "wksht-sine-x-over-x.html#wksht-sine-x-over-x-8",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  To make this match with what we saw in the book, we make one more change. Let so that . Plug this in to your previous answer and manipulate to get the special limit mentioned at the top of this worksheet.   "
},
{
  "id": "wksht-indet-limits",
  "level": "1",
  "url": "wksht-indet-limits.html",
  "type": "Worksheet",
  "number": "",
  "title": "Indeterminate Limits",
  "body": " Indeterminate Limits       Dates  Assigned Date: September 8, 2026  Due Date: September 9, 2026    Objective  In this activity, you will get some practice computing limits. Some will use the direct substitution properly, but others will be indeterminate and will need algebraic simplification to properly solve. The last section of this worksheet will need to be written up and turned in.    Remark  Make sure you pay proper attention to your formatting and notation. This will be necessary throughout this course, and the earlier you get used to it, the better. Most of the grading on this assignment will be focused on this proper write-up of solutions.         In-Class Work  Compute each limit as specified below. Make sure you use proper notation in writing out your work. These problems will not need to be turned in but should be completed for practice.      .           .             .           .            .           for .           and for .            Homework  Make a careful write-up computing each of the limits below and upload your submission to the assignment on Canvas.     .           .           for .          "
},
{
  "id": "wksht-indet-limits-3-1-3-1",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-3-1-3-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "   .       "
},
{
  "id": "wksht-indet-limits-3-1-3-2",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-3-1-3-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "   .       "
},
{
  "id": "wksht-indet-limits-3-1-4-1",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-3-1-4-1",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "   .       "
},
{
  "id": "wksht-indet-limits-3-1-4-2",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-3-1-4-2",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "   .       "
},
{
  "id": "wksht-indet-limits-3-1-5",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-3-1-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "   .       "
},
{
  "id": "wksht-indet-limits-3-1-6",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-3-1-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "   for .       "
},
{
  "id": "wksht-indet-limits-3-1-7",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-3-1-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "   and for .       "
},
{
  "id": "wksht-indet-limits-4-1-3",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-4-1-3",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "   .       "
},
{
  "id": "wksht-indet-limits-4-1-4",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-4-1-4",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "   .       "
},
{
  "id": "wksht-indet-limits-4-1-5",
  "level": "2",
  "url": "wksht-indet-limits.html#wksht-indet-limits-4-1-5",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "   for .       "
},
{
  "id": "wksht-horiz-vert-asympt",
  "level": "1",
  "url": "wksht-horiz-vert-asympt.html",
  "type": "Worksheet",
  "number": "",
  "title": "Horizontal and Vertical Asymptotes",
  "body": " Horizontal and Vertical Asymptotes     Dates  Assigned Date: September 15, 2026  Due Date: September 21, 2026   Objective  In this activity, you'll investigate horizontal and vertical asymptotes of functions. Make sure you use proper notation and reasoning when trying to find these asymptotes. Your work will be graded both on correct answers and proper logic to get to them.        In-Class Work  For each function below, find all vertical and horizontal asymptotes. Determine the behavior of each function near any vertical asymptotes. Afterwards, use this to draw a sketch of the graph of this function. Check your answer against Desmos or a graphing calculator! These should be completed for practice but will not need to be turned in.                                                       Homework  The following problems will need to be written up carefully and turned in to the assignment on Canvas by the due date at the top of the first page.    Find all horizontal and vertical asymptotes of the function . Make sure you show all of the appropriate calculations to verify that these are the asymptotes.      Find all horizontal and vertical asymptotes of the function . Make sure you show all of the appropriate calculations to verify that these are the asymptotes.      "
},
{
  "id": "wksht-horiz-vert-asympt-3-1-3",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-3-1-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-horiz-vert-asympt-3-1-4",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-3-1-4",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-horiz-vert-asympt-3-1-5",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-3-1-5",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-horiz-vert-asympt-3-1-6",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-3-1-6",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-horiz-vert-asympt-3-1-7",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-3-1-7",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-horiz-vert-asympt-3-1-8",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-3-1-8",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-horiz-vert-asympt-3-1-9",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-3-1-9",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-horiz-vert-asympt-4-1-3",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-4-1-3",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Find all horizontal and vertical asymptotes of the function . Make sure you show all of the appropriate calculations to verify that these are the asymptotes.   "
},
{
  "id": "wksht-horiz-vert-asympt-4-1-4",
  "level": "2",
  "url": "wksht-horiz-vert-asympt.html#wksht-horiz-vert-asympt-4-1-4",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Find all horizontal and vertical asymptotes of the function . Make sure you show all of the appropriate calculations to verify that these are the asymptotes.   "
},
{
  "id": "wksht-continuity-ivt",
  "level": "1",
  "url": "wksht-continuity-ivt.html",
  "type": "Worksheet",
  "number": "",
  "title": "Continuity and the IVT",
  "body": " Continuity and the IVT     Dates  Assigned Date: September 16, 2026  Due Date: September 23, 2026   Objective  The assignment will explore different problems involving continuity, including choosing values of constants to make functions continuous and applying the intermediate value theorem to apply roots. In all cases, make sure you focus on the proper logic and reasoning to reach conclusions. Continuity problems require the use of properly-written limits, and IVT problems require stating all of the assumptions of the theorem before you can make the conclusion.        In-Class Work  Complete the problems below. These are good practice but will not need to be turned in.    Show that the function is not continuous at . Is it possible to redefine at these points to make the function continuous? If so, what should those values be?      Is it possible to choose to make the function continuous for all real numbers? If so, what should be?      Is it possible to choose to make the function continuous for all real numbers? If so, what should be?      Is it possible to choose to make the function continuous for all real numbers? If so, what should be?      Is it possible to choose to make the function continuous for all real numbers? If so, what should be?      Is it possible to choose and to make the function continuous for all real numbers? If so, what should and be?      Is it possible to choose and to make the function continuous for all real numbers? If so, what should and be?      Show that has a root between and .      Show that has a root between and .      Show that there is a point between and so that .      Homework  The following problems will need to be written up carefully and turned in to the assignment on Canvas by the due date at the top of the first page.    Is it possible to choose to make the function continuous for all real numbers? If so, what should be?      Use the intermediate value theorem to show that the function has two roots between and . Hint: Check what happens at as well.      "
},
{
  "id": "wksht-continuity-ivt-3-1-3",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Show that the function is not continuous at . Is it possible to redefine at these points to make the function continuous? If so, what should those values be?   "
},
{
  "id": "wksht-continuity-ivt-3-1-4",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-4",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Is it possible to choose to make the function continuous for all real numbers? If so, what should be?   "
},
{
  "id": "wksht-continuity-ivt-3-1-5",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-5",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Is it possible to choose to make the function continuous for all real numbers? If so, what should be?   "
},
{
  "id": "wksht-continuity-ivt-3-1-6",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-6",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Is it possible to choose to make the function continuous for all real numbers? If so, what should be?   "
},
{
  "id": "wksht-continuity-ivt-3-1-7",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-7",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Is it possible to choose to make the function continuous for all real numbers? If so, what should be?   "
},
{
  "id": "wksht-continuity-ivt-3-1-8",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-8",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Is it possible to choose and to make the function continuous for all real numbers? If so, what should and be?   "
},
{
  "id": "wksht-continuity-ivt-3-1-9",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-9",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Is it possible to choose and to make the function continuous for all real numbers? If so, what should and be?   "
},
{
  "id": "wksht-continuity-ivt-3-1-10",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-10",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Show that has a root between and .   "
},
{
  "id": "wksht-continuity-ivt-3-1-11",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-11",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Show that has a root between and .   "
},
{
  "id": "wksht-continuity-ivt-3-1-12",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-1-12",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  Show that there is a point between and so that .   "
},
{
  "id": "wksht-continuity-ivt-3-2-3",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-2-3",
  "type": "Worksheet Exercise",
  "number": "11",
  "title": "",
  "body": "  Is it possible to choose to make the function continuous for all real numbers? If so, what should be?   "
},
{
  "id": "wksht-continuity-ivt-3-2-4",
  "level": "2",
  "url": "wksht-continuity-ivt.html#wksht-continuity-ivt-3-2-4",
  "type": "Worksheet Exercise",
  "number": "12",
  "title": "",
  "body": "  Use the intermediate value theorem to show that the function has two roots between and . Hint: Check what happens at as well.   "
},
{
  "id": "wksht-def-of-deriv",
  "level": "1",
  "url": "wksht-def-of-deriv.html",
  "type": "Worksheet",
  "number": "",
  "title": "Definition of the Derivative",
  "body": " Definition of the Derivative     Dates  Assigned Date: September 22, 2026  Due Date: September 29, 2026   Objective  In this worksheet, you'll practice computing the derivative of a function from the definition. In the future, we'll learn shortcut rules for all of these functions, but it's important for you to know how to work this out from the definition because it tells you where the derivative comes from. If you want to check these with the shortcut rules later, you can, but for this activity, you should work the problems out by hand from the definition. Make sure you use proper limit notation at each step when finding the derivative.        In-Class Work  Compute the derivative of each function below using the definition of the derivative. Then, use what you computed to find the slope of the tangent line to the graph of at the point given. These should be completed for practice but will not need to be turned in.     ,        ,        ,        ,        , . Hint: Write out the limit, then split the expression into two parts that you can handle separately.       ,        ,         Homework  The following problems will need to be written up carefully and turned in to the assignment on Canvas by the due date at the top of the first page. Find the derivative then use that to find the slope of the tangent line at the point given.     ,        ,       "
},
{
  "id": "wksht-def-of-deriv-3-1-3",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-3-1-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-def-of-deriv-3-1-4",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-3-1-4",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-def-of-deriv-3-1-5",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-3-1-5",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-def-of-deriv-3-1-6",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-3-1-6",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-def-of-deriv-3-1-7",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-3-1-7",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "   , . Hint: Write out the limit, then split the expression into two parts that you can handle separately.   "
},
{
  "id": "wksht-def-of-deriv-3-1-8",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-3-1-8",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-def-of-deriv-3-1-9",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-3-1-9",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-def-of-deriv-4-1-3",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-4-1-3",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-def-of-deriv-4-1-4",
  "level": "2",
  "url": "wksht-def-of-deriv.html#wksht-def-of-deriv-4-1-4",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "   ,    "
},
{
  "id": "wksht-derivative-rules",
  "level": "1",
  "url": "wksht-derivative-rules.html",
  "type": "Worksheet",
  "number": "",
  "title": "Derivative Rules",
  "body": " Derivative Rules     Dates  Assigned Date: October 6, 2026  Due Date: October 14, 2026   Objective  In this assignment, you will compute the derivatives of various functions using all of the different derivative rules: basic formulas, Product Rule, Quotient Rule, and Chain Rule. These problems will all be mixed together, so you'll need to identify the appopriate rule to use in each situation. You may also need multiple of these rules for the same problem!        In-Class Work  Find the derivative of each of the functions below. These should be completed for practice but will not need to be turned in. As you are practicing, spend a bit of extra time to notate which rule you are applying and the specific functions to which it applies. You won't necessarily need to show this in the future, but it is very good for practice.                                                                                   Homework  The following problems will need to be written up carefully and turned in to the assignment on Canvas by the due date at the top of the first page. Compute the derivative of each function below.                         "
},
{
  "id": "wksht-derivative-rules-3-1-3",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-4",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-4",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-5",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-5",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-6",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-6",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-7",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-7",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-8",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-8",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-9",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-9",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-10",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-10",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-11",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-11",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-12",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-12",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-3-1-13",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-3-1-13",
  "type": "Worksheet Exercise",
  "number": "11",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-4-1-3",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-4-1-3",
  "type": "Worksheet Exercise",
  "number": "12",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-4-1-4",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-4-1-4",
  "type": "Worksheet Exercise",
  "number": "13",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-derivative-rules-4-1-5",
  "level": "2",
  "url": "wksht-derivative-rules.html#wksht-derivative-rules-4-1-5",
  "type": "Worksheet Exercise",
  "number": "14",
  "title": "",
  "body": "      "
},
{
  "id": "wksht-implicit-diff",
  "level": "1",
  "url": "wksht-implicit-diff.html",
  "type": "Worksheet",
  "number": "",
  "title": "Applications of Implicit Differentiation",
  "body": " Applications of Implicit Differentiation     Dates  Assigned Date: October 14, 2026  Due Date: October 21, 2026   Objective  In this assignment, you will use implicit differentiation to analyze an ellipse and determine many of its graphical properties. You will need to use how the derivative is related to tangent lines and what vertical and horizontal lines look like as equations and on graphs.        Activity   Consider the ellipse defined by the equation . The graph is drawn (without axes) to the right.     f(x,y) = x^2 - x*y + y^2           Compute for this equation.       Find all points on the ellipse where the tangent line is horizontal. Hint: What is the slope when the tangent line is horizontal?      Find all points on the ellipse where the tangent line is vertical. Hint: What is the slope when the tangent line is vertical?       Assume that you were to draw a boundary box around the ellipse with vertical and horizontal lines, each of which is tangent to the ellipse. See the figure to the right. What are the coordinates of each corner of this box?       f(x,y) = x^2 - x*y + y^2                 Find all points on the ellipse where the tangent line has slope . For each of these points, write the equation of the line tangent to the ellipse.       f(x,y) = x^2 - x*y + y^2  l1(x) = x+2  l2(x) = x-2              Find all points on the ellipse where the tangent line has slope . For each of these points, write the equation of the line tangent to the ellipse.       f(x,y) = x^2 - x*y + y^2  l1(x) = -x+2*sqrt(3)  l2(x) = -x-2*sqrt(3)             Find all points on the ellipse where the tangent line goes through the point . Hint: Once you get to a final quadratic to solve for the points, look back to one of the previous two parts. Do any of those lines go through the point ? What does that mean you can do to factor this quadratic?     "
},
{
  "id": "wksht-implicit-diff-3-1-3",
  "level": "2",
  "url": "wksht-implicit-diff.html#wksht-implicit-diff-3-1-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Compute for this equation.   "
},
{
  "id": "wksht-implicit-diff-3-2",
  "level": "2",
  "url": "wksht-implicit-diff.html#wksht-implicit-diff-3-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Find all points on the ellipse where the tangent line is horizontal. Hint: What is the slope when the tangent line is horizontal?   "
},
{
  "id": "wksht-implicit-diff-3-3",
  "level": "2",
  "url": "wksht-implicit-diff.html#wksht-implicit-diff-3-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Find all points on the ellipse where the tangent line is vertical. Hint: What is the slope when the tangent line is vertical?   "
},
{
  "id": "wksht-implicit-diff-3-4-1",
  "level": "2",
  "url": "wksht-implicit-diff.html#wksht-implicit-diff-3-4-1",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Assume that you were to draw a boundary box around the ellipse with vertical and horizontal lines, each of which is tangent to the ellipse. See the figure to the right. What are the coordinates of each corner of this box?   "
},
{
  "id": "wksht-implicit-diff-3-5-1",
  "level": "2",
  "url": "wksht-implicit-diff.html#wksht-implicit-diff-3-5-1",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Find all points on the ellipse where the tangent line has slope . For each of these points, write the equation of the line tangent to the ellipse.   "
},
{
  "id": "wksht-implicit-diff-3-6-1",
  "level": "2",
  "url": "wksht-implicit-diff.html#wksht-implicit-diff-3-6-1",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Find all points on the ellipse where the tangent line has slope . For each of these points, write the equation of the line tangent to the ellipse.   "
},
{
  "id": "wksht-implicit-diff-3-7",
  "level": "2",
  "url": "wksht-implicit-diff.html#wksht-implicit-diff-3-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Find all points on the ellipse where the tangent line goes through the point . Hint: Once you get to a final quadratic to solve for the points, look back to one of the previous two parts. Do any of those lines go through the point ? What does that mean you can do to factor this quadratic?   "
},
{
  "id": "wksht-related-rates",
  "level": "1",
  "url": "wksht-related-rates.html",
  "type": "Worksheet",
  "number": "",
  "title": "Solving Related Rates Problems",
  "body": " Solving Related Rates Problems     Dates  Assigned Date: October 26, 2026  Due Date: November 2, 2026   Objective  In this assignment, you will solve various problems using the techniques of related rates. Make sure you carefully setup the diagram for each problem, define your variables appropriately, and show all of the steps needed to solve the problem.       Part One  Write up the solution to each of the following problems.    If , then what is when if at this time?      Assume that and are related by . If when , find .      Assume that the length of a rectangle is increasing at a rate of 5 while the width decreases at a rate of 4 . Determine the rate of change of the area and perimeter when and . Would either of these rates be different if or were different? Hint: Both and are changing. What does that mean you have to do with the derivative of ?      A triangle is drawn in the xy plane with vertices at , , and . Each of the non-zero coordinates moves away from the origin at a rate of 4 . How fast is the area of the triangle changing when the area is 18 ?      Part Two    A 6 tall man is walking away from a 15 lamppost at a rate of 5 . When he is 8 from the lamppost, how long is his shadow? How fast is the length of his shadow changing at this time?      A person is watching the launch of a model rocket from 50 away. The rocket takes off vertically, and when the angle of inclination to the rocket is radians, the angle is increasing at a rate of radians per minute. How fast is the rocket moving at that moment?      Car A passed through an intersection at 1pm at a speed of 48 mph heading north. Car B passes throuh the same intersection exactly 1 minute later traveling east at a speed of 45 mpm. Both cars continue at the same speed and direction for the next 10 minutes. At 1:05 pm, how fast is the distance between the cars changing?       Two circles have the same center. The inner circle has radius which is increasing at a rate of 3 . The outer circle has radius which is increasing at a rate of 2 . Suppose that is the shaded area between the two circles. How fast is changing when and ? Is increasing or decreasing?           r  R          Two roads intersect at an angle of radians. A police car is parked on the northern road, 10 from the intersection. A van drives east away from the interction. At some moment, the policeman uses his radar gun to determine that the distance between the police car and the van is 20 and increasing at a rate of 6 . Find the speed of the van.          P   V          A snowball melts in such a way that the surface area decreases at a rate of 2\\pi . Determine how fast the volume is decreasing when the radius is 10 .      Challenge Problem    A weight is being lifted by a pulley that is suspended 26 above the ground. It is being lifted by a 6 tall man who is holding the end of a 70 rope. He is walking away from the pulley at a rate of 4 . How fast is the weight being lifted up when the man is 48 from directly under the pulley?     "
},
{
  "id": "wksht-related-rates-3-3",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-3-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  If , then what is when if at this time?   "
},
{
  "id": "wksht-related-rates-3-4",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-3-4",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Assume that and are related by . If when , find .   "
},
{
  "id": "wksht-related-rates-3-5",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-3-5",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Assume that the length of a rectangle is increasing at a rate of 5 while the width decreases at a rate of 4 . Determine the rate of change of the area and perimeter when and . Would either of these rates be different if or were different? Hint: Both and are changing. What does that mean you have to do with the derivative of ?   "
},
{
  "id": "wksht-related-rates-3-6",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-3-6",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  A triangle is drawn in the xy plane with vertices at , , and . Each of the non-zero coordinates moves away from the origin at a rate of 4 . How fast is the area of the triangle changing when the area is 18 ?   "
},
{
  "id": "wksht-related-rates-4-2",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-4-2",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  A 6 tall man is walking away from a 15 lamppost at a rate of 5 . When he is 8 from the lamppost, how long is his shadow? How fast is the length of his shadow changing at this time?   "
},
{
  "id": "wksht-related-rates-4-3",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-4-3",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  A person is watching the launch of a model rocket from 50 away. The rocket takes off vertically, and when the angle of inclination to the rocket is radians, the angle is increasing at a rate of radians per minute. How fast is the rocket moving at that moment?   "
},
{
  "id": "wksht-related-rates-4-4",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-4-4",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Car A passed through an intersection at 1pm at a speed of 48 mph heading north. Car B passes throuh the same intersection exactly 1 minute later traveling east at a speed of 45 mpm. Both cars continue at the same speed and direction for the next 10 minutes. At 1:05 pm, how fast is the distance between the cars changing?   "
},
{
  "id": "wksht-related-rates-4-5-1",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-4-5-1",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Two circles have the same center. The inner circle has radius which is increasing at a rate of 3 . The outer circle has radius which is increasing at a rate of 2 . Suppose that is the shaded area between the two circles. How fast is changing when and ? Is increasing or decreasing?   "
},
{
  "id": "wksht-related-rates-4-6-1",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-4-6-1",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Two roads intersect at an angle of radians. A police car is parked on the northern road, 10 from the intersection. A van drives east away from the interction. At some moment, the policeman uses his radar gun to determine that the distance between the police car and the van is 20 and increasing at a rate of 6 . Find the speed of the van.   "
},
{
  "id": "wksht-related-rates-4-7",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-4-7",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  A snowball melts in such a way that the surface area decreases at a rate of 2\\pi . Determine how fast the volume is decreasing when the radius is 10 .   "
},
{
  "id": "wksht-related-rates-5-2",
  "level": "2",
  "url": "wksht-related-rates.html#wksht-related-rates-5-2",
  "type": "Worksheet Exercise",
  "number": "11",
  "title": "",
  "body": "  A weight is being lifted by a pulley that is suspended 26 above the ground. It is being lifted by a 6 tall man who is holding the end of a 70 rope. He is walking away from the pulley at a rate of 4 . How fast is the weight being lifted up when the man is 48 from directly under the pulley?   "
},
{
  "id": "wksht-graph-sketching",
  "level": "1",
  "url": "wksht-graph-sketching.html",
  "type": "Worksheet",
  "number": "",
  "title": "Graph Sketching",
  "body": " Graph Sketching     Dates  Assigned Date: November 17, 2026  Due Date: November 24, 2026   Objective  In this assignment, you will work through various types of graph sketching problems to learn how to analyze the graph of a function using the derivative. Take your time and lay out all of the information for the problem before you try to draw the graph. Use the included organizers and axes to collect the information and draw the graph.        Shape of Graphs            f'(x) \\gt 0   f'(x)  <  0   f''(x) \\gt 0   f''(x)  \\lt  0                f'(x) = 0   f'(x) DNE  Local Max  Local Min                \\displaystyle \\lim_{x\\rightarrow a^+} f(x) = \\infty   \\displaystyle \\lim_{x\\rightarrow a^+} f(x) = -\\infty   \\displaystyle \\lim_{x\\rightarrow a^-} f(x)   = \\infty   \\displaystyle \\lim_{x\\rightarrow a^-} f(x)   = -\\infty           Warm-Up    Sketch the graph of the function .      Turn-In Exercises    Sketch the graph of the function .      Sketch the graph of the function .      Let be the function whose formula and first two derivatives are given below: .     Find all critical points of and determine if they are local maxima or local minima.      Find all intervals where is increasing.      Find all inflection points of .      Find all intervals where is concave down.       Sketch a graph of a function that satifies all of the following properties.              and .         Sign chart of    Sign Chart for f prime    numPts = 2  locs = [-5, 3]  vals = ['-3', '3']  valMarks = ['UND', 'ZERO']  signs = ['+', '+', '-']  signs_loc = (-7, 0, 5)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}        Sign chart of    Sign Chart for f double prime    numPts = 2  locs = [-5, 5]  vals = ['-3', '6']  valMarks = ['UND', 'ZERO']  signs = ['+', '-', '+']  signs_loc = (-7, 0, 7)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}                  Graph Sketching Organizer   f(x) =   f'(x) =   f''(x) =    f'    f''     Domain   X-intercepts   Y-intercepts   Vertical Asymptotes   Horizontal Asymptotes   Increasing   Decreasing   Local Max and Mins   Concave Up   Concave Down   Inflection Points            Graph Sketching Organizer   f(x) =   f'(x) =   f''(x) =    f'    f''     Domain   X-intercepts   Y-intercepts   Vertical Asymptotes   Horizontal Asymptotes   Increasing   Decreasing   Local Max and Mins   Concave Up   Concave Down   Inflection Points            Graph Sketching Organizer   f(x) =   f'(x) =   f''(x) =    f'    f''     Domain   X-intercepts   Y-intercepts   Vertical Asymptotes   Horizontal Asymptotes   Increasing   Decreasing   Local Max and Mins   Concave Up   Concave Down   Inflection Points            Graph Sketching Organizer   f(x) =   f'(x) =   f''(x) =    f'    f''     Domain   X-intercepts   Y-intercepts   Vertical Asymptotes   Horizontal Asymptotes   Increasing   Decreasing   Local Max and Mins   Concave Up   Concave Down   Inflection Points                                                   "
},
{
  "id": "wksht-graph-sketching-4-1-2",
  "level": "2",
  "url": "wksht-graph-sketching.html#wksht-graph-sketching-4-1-2",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Sketch the graph of the function .   "
},
{
  "id": "wksht-graph-sketching-4-2-2",
  "level": "2",
  "url": "wksht-graph-sketching.html#wksht-graph-sketching-4-2-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Sketch the graph of the function .   "
},
{
  "id": "wksht-graph-sketching-4-2-3",
  "level": "2",
  "url": "wksht-graph-sketching.html#wksht-graph-sketching-4-2-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Sketch the graph of the function .   "
},
{
  "id": "wksht-graph-sketching-4-2-4",
  "level": "2",
  "url": "wksht-graph-sketching.html#wksht-graph-sketching-4-2-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Let be the function whose formula and first two derivatives are given below: .     Find all critical points of and determine if they are local maxima or local minima.      Find all intervals where is increasing.      Find all inflection points of .      Find all intervals where is concave down.    "
},
{
  "id": "wksht-graph-sketching-4-2-5",
  "level": "2",
  "url": "wksht-graph-sketching.html#wksht-graph-sketching-4-2-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Sketch a graph of a function that satifies all of the following properties.              and .         Sign chart of    Sign Chart for f prime    numPts = 2  locs = [-5, 3]  vals = ['-3', '3']  valMarks = ['UND', 'ZERO']  signs = ['+', '+', '-']  signs_loc = (-7, 0, 5)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}        Sign chart of    Sign Chart for f double prime    numPts = 2  locs = [-5, 5]  vals = ['-3', '6']  valMarks = ['UND', 'ZERO']  signs = ['+', '-', '+']  signs_loc = (-7, 0, 7)      ${vals[k]}  ${valMarks[k]}  ${signs[k]}   ${signs[numPts]}          "
},
{
  "id": "wksht-optimization",
  "level": "1",
  "url": "wksht-optimization.html",
  "type": "Worksheet",
  "number": "",
  "title": "Optimization",
  "body": " Optimization     Dates  Assigned Date: November 24, 2026  Due Date: December 4, 2026   Objective  In this assignment, you will work through several scaffolded optimization problems. The steps will guide you through the process of how to structure and solve these problems. The problems to turn in at the end will not have this scaffolding, but you'll want to follow the same process to solve it correctly.        Scaffolded Problems    Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 10 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 90 of fencing, what are the dimensions of the largest pen (by area) that can be made?     Draw a picture for this problem. Your sketch should be a rectangle, and part of one side of that rectangle is blocked by a barn. Since we're looking for dimensions in this problem, what should our variables be? Label each side of your diagram with those variables. Make sure to factor in the barn length when you do this.          Barn  Pen  10  10  l-10  w  w  l      The variables we are allowed to pick here are the length and width of the pen. Note that the fence on the bottom side only takes up in length because the barn fills in the last 10 feet.      What is our objective function? What are we trying to maximize? How can we write that in terms of our variables from the previous part?    We are trying to maximize the area here. Based on our choice of variables above, this is .      What constraints do we have on this problem? One of the constraints involves the amount of fencing that Farmer Brown has. The other constraints involve the fact that every length in your picture must be non-negative. Make sure your constraints make every length non-negative, not just some of them.    We have several constraints in this problem. The first is that all lengths in the diagram must be positive. This means that , and or . Therefore, the relevant constraints here are that and . Finally, we have the perimeter constraint that says that we have 90 of fencing. Based on the parts of the diagram that need fencing, this tells us that or .      Use the constraints to convert this problem into a maximization problem for a function of one variable on an interval. You'll need to solve out for one of the variables in one of the constraints, plug that into the objective function, and then determine the interval from the physical constraints.    Taking the perimeter constraint, , we can rewrite this as . Plugging this into our objective function gives . We then need an interval in to make this relevant. We already know . From the constraint, we get that or . Therefore, we are looking to maximize on the interval .      Solve the calculus problem. This will involve taking the derivative, setting to zero to find critical points, and then plugging all valid points into the original function. Do we want to consider the critical point here? Is it in the correct interval? Where is the maximum value?    We first differentiate the objective function: . Setting this to zero and solving for gives . This is within our interval, so the three points we need to check are , , and . Computing (using the original factored form), we see that . Therefore, the maximum value is .      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asked us for the dimensions of the largest pen by area. We found that gave us the maximum, which corresponds to a value of . Therefore, the largest pen that can be built is 25 by 25 .          Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 50 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 90 of fencing, what are the dimensions of the largest pen (by area) that can be made?     Draw a picture for this problem. Your sketch should be a rectangle, and part of one side of that rectangle is blocked by a barn. Since we're looking for dimensions in this problem, what should our variables be? Label each side of your diagram with those variables. Make sure to factor in the barn length when you do this.          Barn  Pen  50  50  l-50  w  w  l      The variables we are allowed to pick here are the length and width of the pen. Note that the fence on the bottom side only takes up in length because the barn fills in the last 50 feet.      What is our objective function? How can we write that in terms of our variables from the previous part?    We are trying to maximize the area here. Based on our choice of variables above, this is .      What constraints do we have on this problem? One of the constraints involves the amount of fencing that Farmer Brown has. The other constraints involve the fact that every length in your picture must be non-negative. Make sure your constraints make every length non-negative, not just some of them.    We have several constraints in this problem. The first is that all lengths in the diagram must be positive. This means that , and or . Therefore, the relevant constraints here are that and . Finally, we have the perimeter constraint that says that we have 90 of fencing. Based on the parts of the diagram that need fencing, this tells us that or .      Use the constraints to convert this problem into a maximization problem for a function of one variable on an interval.    Taking the perimeter constraint, , we can rewrite this as . Plugging this into our objective function gives . We then need an interval in to make this relevant. We already know . From the constraint, we get that or . Therefore, we are looking to maximize on the interval .      Solve the calculus problem. Do we want to consider the critical point here? Is it in the correct interval? Where is the maximum value?    We first differentiate the objective function: . Setting this to zero and solving for gives . However, the interval we are considering here is . Therefore, is outside this interval and we do not want to consider it. Thus, the only two points that we need to check are the endpoints, and . Computing (using the original factored form), we see that . Therefore, the maximum value is .      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asked us for the dimensions of the largest pen by area. We found that gave us the maximum, which corresponds to a value of . Therefore, the largest pen that can be built is 50 by 20 . In this scenario, the pen is exactly as wide as the barn and stretches 20 away from it.         I am standing on the beach, right on the edge of the water, and want to reach a buoy out in the water. The edge of the water is a straight line, and the buoy is 24 out in the water and 40 down the shore. If I can run at a rate of 13 and can swim at a rate of 5 , how far should I run down the shore before jumping in the water to get to the buoy in the minimum amount of time?     Draw a picture for this problem. You should start with a triangle which starts from your current position, one side goes straight down the beach until it is even with the buoy, then extends perpendicular out to the buoy. What you get to choose here is how far you run down the shore before jumping in , which means you get to pick a point along the side on the beach at which to jump in the water, after which point you'll swim on a straight-line to the buoy. Let be the distance you decide to run on the shore and the remaining distance to the perpendicular point. Solve for all other lengths in your image.         Water  Beach       x  y     40     24  Start  Buoy      The diagram shows these variables as described in the problem statement. is the distance that you run down the shore before jumping into the water and is the remaining distance to the spot directly in line with the buoy. The buoy is 40 down the shore and 24 out into the water.      What is our objective function? We want to minimize the time it takes to get to the buoy. If you know how fast you run, and how far you run is , how long does it take you to get that far? Do the same for the swimming part and add them together.    Our objective function here is time. Since distance is rate times time, we can find time as distance divided by rate. For the running part, we know that we run at a speed of 13 , and since we run a distance of , the time it takes us to do this is seconds. Similarly, we can swim at a rate of 5 . However, the distance we swim is not , it is the hypotenuse of the right triangle in the bottom right corner. Therefore, this distance is and so the time it takes to swim out to the buoy is seconds. Thus, our final objective function is these two terms added together: .      What constraints do we have on this problem? We can determine how and relate. It is much easier to solve this problem in terms of than . What's the biggest and smallest can be?    For this problem, we know that and because they are both lengths. We also know that because those two lengths make up the entire distance to the point in line with the buoy. From this, we know that so that implies that .      Use the constraints to convert this problem into a minimization problem for a function of one variable on an interval.    We can take our objective function and plug in the fact that to get a function of one variable . Based on the previous part, we know that we want and , so we are trying to minimize this function on .      Solve the calculus problem. Do we want to consider the critical point here? Is it in the correct interval? Where is the minimum value?    We can rewrite the objective function as . Taking the derivative of this function gives and we want to solve for any values where this is zero. Setting this to zero and rearranging gives . We can then square both sides of the equation to get .  The critical point of is within the desired interval of , so we need to check three points: , , and . . Therefore, the minimum value is attained at .      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asks how far you should run down the shore before jumping in the water. Based on the diagram, this , which we saw is . Since the minimum is attained when , it happens when . Therefore, you should run 30 down the beach before jumping into the water and swimming to the buoy in order to minimize the time it takes to get there.         Find the radius and height of a cylindrical can that will minimze the amount of material needed to build it given that the can must hold a volume of 54\\pi .      We don't technically need a picture for this one, but it won't hurt to sketch one anyway. What variables are we allowed to pick to specify this can?        be(t) = ((1 + 1*cos(t)), 0 + 0.3*sin(t))        r   r     h      We are able to choose the radius and height of the cylinder.      What is our objective function?    If we want to minimize the amount of material used, that means we want to minimize the surface area. Therefore, our objective function is .      What constraints do we have on this problem? Are they restrictions on what the variables can be?    The main constraints are that all lengths must be positive, namely and . Outisde of that, we know that the volume must be 54\\pi . This means that .      Use the constraints to convert this problem into a minimization problem for a function of one variable on an interval. What kind of interval do you get here?    We can use the volume equation and solve for , which will allow us to reduce the objective function to one variable. . This allows us to write the surface area equation as . We already know that we need . With , we have that , and this gives us no upper bound on . Therefore, we are trying to minimize the function on the interval .      Solve the calculus problem. Do we want to consider the critical point here? Is it in the correct interval? Where is the minimum value? Since we have an open interval, we need to be a bit more careful about justifying that we have a minimum. We can either use the first derivative test or limits.    To start, we take the derivative of our objective function: . To find critical points, we want this derivative to be zero or undefined. This is only undefined at , which is not in our domain. For the derivative being zero, we get . Therefore, the only critical point is at . This should be a minimum, but we need to justify that somehow.  Option 1: Limits. While we don't have actual endpoints for this interval that we can plug in, we can take limits as the surface area approaches those values. For this, we see that . Since both endpoints go to infinity and the value at the critical point is , this means that the surface area is minimized at .  Option 2: First derivative. We can build a sign chart for . For , say  and for , say , . Therefore, the function is decreasing for and increasing for , which means that the value at is a global minimum.  Option 3: Second Derivative. We compute : which is always positive for any positive value of . Since the second derivative is always positive (it needs to be always positive, not just positive at the one point), we know that the one critical point that we find must be a global minimum.  In any of the three cases, we verify that is a global minimum for this function.      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asked us to find the radius and height of the cylindrical can that minimizes the surface area with the given volume. We know that the global minimum happens at . Plugging this back into the equation defining tells us that . Therefore, the can that minimizes the surface area has a radius of 3 and height of 6 .        Turn-In Exercises  Write up solutions to both of these exercises. The individual steps are not outlined for you, but following the same process as the earlier examples will help you reach the correct answer.    You want to build a rectangular, open-topped box out of a sheet of metal by cutting away the corners and folding up the sides. What is the volume of the largest box you can build if the initial sheet of metal is 5 inches by 8 inches?                8  5      x  x  x  x  x  x  x  x               x  x  x             I want to build a rectangular display case to be mounted on the wall. The front should be made of glass, which costs $5 per square foot. The sides will be made of wood, costing $1 per square foot, and the back will be reinforced at a cost of $3 per square foot. Assume that I need the display case to be exactly 2 feet deep. What are the dimensions of the largest case (by volume) that I can make with $240?   Hint: The cost is the constraint that you need here. Set up an equation for the cost based on the dimensions of the display case.     "
},
{
  "id": "wksht-optimization-3-1-2",
  "level": "2",
  "url": "wksht-optimization.html#wksht-optimization-3-1-2",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 10 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 90 of fencing, what are the dimensions of the largest pen (by area) that can be made?     Draw a picture for this problem. Your sketch should be a rectangle, and part of one side of that rectangle is blocked by a barn. Since we're looking for dimensions in this problem, what should our variables be? Label each side of your diagram with those variables. Make sure to factor in the barn length when you do this.          Barn  Pen  10  10  l-10  w  w  l      The variables we are allowed to pick here are the length and width of the pen. Note that the fence on the bottom side only takes up in length because the barn fills in the last 10 feet.      What is our objective function? What are we trying to maximize? How can we write that in terms of our variables from the previous part?    We are trying to maximize the area here. Based on our choice of variables above, this is .      What constraints do we have on this problem? One of the constraints involves the amount of fencing that Farmer Brown has. The other constraints involve the fact that every length in your picture must be non-negative. Make sure your constraints make every length non-negative, not just some of them.    We have several constraints in this problem. The first is that all lengths in the diagram must be positive. This means that , and or . Therefore, the relevant constraints here are that and . Finally, we have the perimeter constraint that says that we have 90 of fencing. Based on the parts of the diagram that need fencing, this tells us that or .      Use the constraints to convert this problem into a maximization problem for a function of one variable on an interval. You'll need to solve out for one of the variables in one of the constraints, plug that into the objective function, and then determine the interval from the physical constraints.    Taking the perimeter constraint, , we can rewrite this as . Plugging this into our objective function gives . We then need an interval in to make this relevant. We already know . From the constraint, we get that or . Therefore, we are looking to maximize on the interval .      Solve the calculus problem. This will involve taking the derivative, setting to zero to find critical points, and then plugging all valid points into the original function. Do we want to consider the critical point here? Is it in the correct interval? Where is the maximum value?    We first differentiate the objective function: . Setting this to zero and solving for gives . This is within our interval, so the three points we need to check are , , and . Computing (using the original factored form), we see that . Therefore, the maximum value is .      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asked us for the dimensions of the largest pen by area. We found that gave us the maximum, which corresponds to a value of . Therefore, the largest pen that can be built is 25 by 25 .    "
},
{
  "id": "wksht-optimization-4-1",
  "level": "2",
  "url": "wksht-optimization.html#wksht-optimization-4-1",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Farmer Brown is building a pen for sheep. This pen will be built in a rectangular shape next to a 50 foot long barn, so the part of one side that is adjacent to the barn wall does not need to be fenced. If Farmer Brown has 90 of fencing, what are the dimensions of the largest pen (by area) that can be made?     Draw a picture for this problem. Your sketch should be a rectangle, and part of one side of that rectangle is blocked by a barn. Since we're looking for dimensions in this problem, what should our variables be? Label each side of your diagram with those variables. Make sure to factor in the barn length when you do this.          Barn  Pen  50  50  l-50  w  w  l      The variables we are allowed to pick here are the length and width of the pen. Note that the fence on the bottom side only takes up in length because the barn fills in the last 50 feet.      What is our objective function? How can we write that in terms of our variables from the previous part?    We are trying to maximize the area here. Based on our choice of variables above, this is .      What constraints do we have on this problem? One of the constraints involves the amount of fencing that Farmer Brown has. The other constraints involve the fact that every length in your picture must be non-negative. Make sure your constraints make every length non-negative, not just some of them.    We have several constraints in this problem. The first is that all lengths in the diagram must be positive. This means that , and or . Therefore, the relevant constraints here are that and . Finally, we have the perimeter constraint that says that we have 90 of fencing. Based on the parts of the diagram that need fencing, this tells us that or .      Use the constraints to convert this problem into a maximization problem for a function of one variable on an interval.    Taking the perimeter constraint, , we can rewrite this as . Plugging this into our objective function gives . We then need an interval in to make this relevant. We already know . From the constraint, we get that or . Therefore, we are looking to maximize on the interval .      Solve the calculus problem. Do we want to consider the critical point here? Is it in the correct interval? Where is the maximum value?    We first differentiate the objective function: . Setting this to zero and solving for gives . However, the interval we are considering here is . Therefore, is outside this interval and we do not want to consider it. Thus, the only two points that we need to check are the endpoints, and . Computing (using the original factored form), we see that . Therefore, the maximum value is .      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asked us for the dimensions of the largest pen by area. We found that gave us the maximum, which corresponds to a value of . Therefore, the largest pen that can be built is 50 by 20 . In this scenario, the pen is exactly as wide as the barn and stretches 20 away from it.    "
},
{
  "id": "wksht-optimization-5-1",
  "level": "2",
  "url": "wksht-optimization.html#wksht-optimization-5-1",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  I am standing on the beach, right on the edge of the water, and want to reach a buoy out in the water. The edge of the water is a straight line, and the buoy is 24 out in the water and 40 down the shore. If I can run at a rate of 13 and can swim at a rate of 5 , how far should I run down the shore before jumping in the water to get to the buoy in the minimum amount of time?     Draw a picture for this problem. You should start with a triangle which starts from your current position, one side goes straight down the beach until it is even with the buoy, then extends perpendicular out to the buoy. What you get to choose here is how far you run down the shore before jumping in , which means you get to pick a point along the side on the beach at which to jump in the water, after which point you'll swim on a straight-line to the buoy. Let be the distance you decide to run on the shore and the remaining distance to the perpendicular point. Solve for all other lengths in your image.         Water  Beach       x  y     40     24  Start  Buoy      The diagram shows these variables as described in the problem statement. is the distance that you run down the shore before jumping into the water and is the remaining distance to the spot directly in line with the buoy. The buoy is 40 down the shore and 24 out into the water.      What is our objective function? We want to minimize the time it takes to get to the buoy. If you know how fast you run, and how far you run is , how long does it take you to get that far? Do the same for the swimming part and add them together.    Our objective function here is time. Since distance is rate times time, we can find time as distance divided by rate. For the running part, we know that we run at a speed of 13 , and since we run a distance of , the time it takes us to do this is seconds. Similarly, we can swim at a rate of 5 . However, the distance we swim is not , it is the hypotenuse of the right triangle in the bottom right corner. Therefore, this distance is and so the time it takes to swim out to the buoy is seconds. Thus, our final objective function is these two terms added together: .      What constraints do we have on this problem? We can determine how and relate. It is much easier to solve this problem in terms of than . What's the biggest and smallest can be?    For this problem, we know that and because they are both lengths. We also know that because those two lengths make up the entire distance to the point in line with the buoy. From this, we know that so that implies that .      Use the constraints to convert this problem into a minimization problem for a function of one variable on an interval.    We can take our objective function and plug in the fact that to get a function of one variable . Based on the previous part, we know that we want and , so we are trying to minimize this function on .      Solve the calculus problem. Do we want to consider the critical point here? Is it in the correct interval? Where is the minimum value?    We can rewrite the objective function as . Taking the derivative of this function gives and we want to solve for any values where this is zero. Setting this to zero and rearranging gives . We can then square both sides of the equation to get .  The critical point of is within the desired interval of , so we need to check three points: , , and . . Therefore, the minimum value is attained at .      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asks how far you should run down the shore before jumping in the water. Based on the diagram, this , which we saw is . Since the minimum is attained when , it happens when . Therefore, you should run 30 down the beach before jumping into the water and swimming to the buoy in order to minimize the time it takes to get there.    "
},
{
  "id": "wksht-optimization-6-1",
  "level": "2",
  "url": "wksht-optimization.html#wksht-optimization-6-1",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Find the radius and height of a cylindrical can that will minimze the amount of material needed to build it given that the can must hold a volume of 54\\pi .      We don't technically need a picture for this one, but it won't hurt to sketch one anyway. What variables are we allowed to pick to specify this can?        be(t) = ((1 + 1*cos(t)), 0 + 0.3*sin(t))        r   r     h      We are able to choose the radius and height of the cylinder.      What is our objective function?    If we want to minimize the amount of material used, that means we want to minimize the surface area. Therefore, our objective function is .      What constraints do we have on this problem? Are they restrictions on what the variables can be?    The main constraints are that all lengths must be positive, namely and . Outisde of that, we know that the volume must be 54\\pi . This means that .      Use the constraints to convert this problem into a minimization problem for a function of one variable on an interval. What kind of interval do you get here?    We can use the volume equation and solve for , which will allow us to reduce the objective function to one variable. . This allows us to write the surface area equation as . We already know that we need . With , we have that , and this gives us no upper bound on . Therefore, we are trying to minimize the function on the interval .      Solve the calculus problem. Do we want to consider the critical point here? Is it in the correct interval? Where is the minimum value? Since we have an open interval, we need to be a bit more careful about justifying that we have a minimum. We can either use the first derivative test or limits.    To start, we take the derivative of our objective function: . To find critical points, we want this derivative to be zero or undefined. This is only undefined at , which is not in our domain. For the derivative being zero, we get . Therefore, the only critical point is at . This should be a minimum, but we need to justify that somehow.  Option 1: Limits. While we don't have actual endpoints for this interval that we can plug in, we can take limits as the surface area approaches those values. For this, we see that . Since both endpoints go to infinity and the value at the critical point is , this means that the surface area is minimized at .  Option 2: First derivative. We can build a sign chart for . For , say  and for , say , . Therefore, the function is decreasing for and increasing for , which means that the value at is a global minimum.  Option 3: Second Derivative. We compute : which is always positive for any positive value of . Since the second derivative is always positive (it needs to be always positive, not just positive at the one point), we know that the one critical point that we find must be a global minimum.  In any of the three cases, we verify that is a global minimum for this function.      State your answer in terms of the original context of the problem. What did the problem ask you for and how can you state that based on the information that you know?    The problem asked us to find the radius and height of the cylindrical can that minimizes the surface area with the given volume. We know that the global minimum happens at . Plugging this back into the equation defining tells us that . Therefore, the can that minimizes the surface area has a radius of 3 and height of 6 .    "
},
{
  "id": "wksht-optimization-7-1-3",
  "level": "2",
  "url": "wksht-optimization.html#wksht-optimization-7-1-3",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  You want to build a rectangular, open-topped box out of a sheet of metal by cutting away the corners and folding up the sides. What is the volume of the largest box you can build if the initial sheet of metal is 5 inches by 8 inches?                8  5      x  x  x  x  x  x  x  x               x  x  x       "
},
{
  "id": "wksht-optimization-8-1",
  "level": "2",
  "url": "wksht-optimization.html#wksht-optimization-8-1",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  I want to build a rectangular display case to be mounted on the wall. The front should be made of glass, which costs $5 per square foot. The sides will be made of wood, costing $1 per square foot, and the back will be reinforced at a cost of $3 per square foot. Assume that I need the display case to be exactly 2 feet deep. What are the dimensions of the largest case (by volume) that I can make with $240?   Hint: The cost is the constraint that you need here. Set up an equation for the cost based on the dimensions of the display case.   "
},
{
  "id": "wksht-integral-riemann-sum",
  "level": "1",
  "url": "wksht-integral-riemann-sum.html",
  "type": "Worksheet",
  "number": "",
  "title": "Definite Integrals from Riemann Sums",
  "body": " Definite Integrals from Riemann Sums     Dates  Assigned Date: November 30, 2026  Due Date: December 9, 2026   Objective  In this assignment, you will work through the process of finding a definite integral as the limit of Riemann sums. This is a tedious process, but the goal is that by walking through it you can see how the limit involved gives the area under the curve and shows why these calculations are useful. We'll have a better way to find these areas after discussing the Fundamental Theorem of Calculus, but as of now, this is what we have. You will complete and turn in the entire worksheet to Canvas.        Activity  For this activity, we will use limits to compute , which represents the area under the graph of over the interval .  Recall that the general formula for a definite integral in the book is where . This formula assumes that you have evenly-sized rectangles and use right endpoints for the height.    Actual Area       f(x) = x^2 + 3*x         4 rectangles       f(x) = x^2 + 3*x         8 rectangles       f(x) = x^2 + 3*x              On the graph in , shade in the area that we are trying to compute with .      First, we will approximate this area using a Riemann sum with 4 evenly-sized rectangles, using the right endpoints for the height. This means we want to take in the formula above.     If , what is ? How wide are the rectangles for this situation?      Write out a list of the  -values that you will plug in to determine the height. Using , determine a formula for , the right endpoint of the th rectangle.      On the graph in , draw and lightly shade these four rectangles in their appropriate positions on the graph. Will the answer you get from this total area be larger or smaller than the actual area under the curve?      Write out a sum that computes the total area of these rectangles. You should write this sum first as where you will fill in numbers for the and , and then you can evaluate at each of the points and compute the total value.         Next, we will approximate this area using a Riemann sum with 8 evenly-sized rectangles, using the right endpoints for the height. This means we want to take in the formula above.     If , what is ? How wide are the rectangles for this situation?      Write out a list of the  -values that you will plug in to determine the height. Using , determine a formula for , the right endpoint of the th rectangle.      On the graph in , draw and lightly shade these eight rectangles in their appropriate positions on the graph. Will the answer you get from this total area be larger or smaller than the actual area under the curve?      Write out a sum that computes the total area of these rectangles. You should write this sum first as where you will fill in the formula for and the number for . Then, you can write this sum out long-hand, writing the individual number in for each , and finally you can evaluate at each of the points and compute the total value.         Now, we want to set this up for a general number of rectangles . This means we won't be able to get a value right away, but can set up an expression that will help us get there later. It will follow the same processes as the previous versions.     If , what is ? How wide are the rectangles for this situation?      Write out a list of the first three -values that you will plug in to determine the height. Using , determine a formula for , the right endpoint of the th rectangle. This formula should work for all from to .      Write out a sum that computes the total area of these rectangles. You should reference for how this sum should be set up. In that formula, you should leave the function as a letter, but plug in the formulas that you just found for and .      As a last step for this part, we want to use the formula that we have for to get a sum that we can evaluate. Plug the formula that you got for into to get a sum expression that we can work with. Make sure you have parentheses as needed.         Now, we want to simplify the sum from the previous problem. To do so, we'll need some summation formulas: . Our goal with this process is to manipulate the expression so that it no longer has any summation symbols in it and only depends on (not ). Note: If you've been working in the packet so far, you'll want to move to separate paper for this part. There's definitely not enough space here.     Take your summation expression from the previous part and distribute out as much as you can. Distribute the squared to everything it is attached to, distribute the to everything, and move the to the right of each term. Your goal here should be something like where the are a combination of numbers and that do not involve .      Since the notation is addition, we know that we can split it up across addition, and can factor out constants, namely as long as does not depend on . (In this case, is allowed to involve , which it will). Combine these two ideas to convert this expression to something of the form where the are a combination of numbers and that do not involve .      Apply the formulas in to replace the summations in your previous step with formulas depending only on . You can simplify a bit if you want here but you do not have to.       Now, the last step in this process is to compute the actual area under the curve.     In , the actual area is defined as the limit as of the sum. In the last problem, we manipulated the sum to only depend on , which means we can take this limit. What value do we get here for the actual area under the curve? ( Hint: Think about horizontal asyptotes.)      Compare this answer to the approximate areas you got for 4 and 8 rectangles. Was your assumption correct as to if the approximate areas were too big or too small?      "
},
{
  "id": "wksht-definite-int-sketch-one-fig",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-definite-int-sketch-one-fig",
  "type": "Figure",
  "number": "334",
  "title": "",
  "body": " Actual Area       f(x) = x^2 + 3*x       "
},
{
  "id": "wksht-definite-int-sketch-two-fig",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-definite-int-sketch-two-fig",
  "type": "Figure",
  "number": "335",
  "title": "",
  "body": " 4 rectangles       f(x) = x^2 + 3*x       "
},
{
  "id": "wksht-definite-int-sketch-three-fig",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-definite-int-sketch-three-fig",
  "type": "Figure",
  "number": "336",
  "title": "",
  "body": " 8 rectangles       f(x) = x^2 + 3*x       "
},
{
  "id": "wksht-integral-riemann-sum-4-1",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-integral-riemann-sum-4-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  On the graph in , shade in the area that we are trying to compute with .   "
},
{
  "id": "wksht-integral-riemann-sum-4-2",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-integral-riemann-sum-4-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  First, we will approximate this area using a Riemann sum with 4 evenly-sized rectangles, using the right endpoints for the height. This means we want to take in the formula above.     If , what is ? How wide are the rectangles for this situation?      Write out a list of the  -values that you will plug in to determine the height. Using , determine a formula for , the right endpoint of the th rectangle.      On the graph in , draw and lightly shade these four rectangles in their appropriate positions on the graph. Will the answer you get from this total area be larger or smaller than the actual area under the curve?      Write out a sum that computes the total area of these rectangles. You should write this sum first as where you will fill in numbers for the and , and then you can evaluate at each of the points and compute the total value.    "
},
{
  "id": "wksht-integral-riemann-sum-5-1",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-integral-riemann-sum-5-1",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Next, we will approximate this area using a Riemann sum with 8 evenly-sized rectangles, using the right endpoints for the height. This means we want to take in the formula above.     If , what is ? How wide are the rectangles for this situation?      Write out a list of the  -values that you will plug in to determine the height. Using , determine a formula for , the right endpoint of the th rectangle.      On the graph in , draw and lightly shade these eight rectangles in their appropriate positions on the graph. Will the answer you get from this total area be larger or smaller than the actual area under the curve?      Write out a sum that computes the total area of these rectangles. You should write this sum first as where you will fill in the formula for and the number for . Then, you can write this sum out long-hand, writing the individual number in for each , and finally you can evaluate at each of the points and compute the total value.    "
},
{
  "id": "wksht-integral-riemann-sum-6-1",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-integral-riemann-sum-6-1",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Now, we want to set this up for a general number of rectangles . This means we won't be able to get a value right away, but can set up an expression that will help us get there later. It will follow the same processes as the previous versions.     If , what is ? How wide are the rectangles for this situation?      Write out a list of the first three -values that you will plug in to determine the height. Using , determine a formula for , the right endpoint of the th rectangle. This formula should work for all from to .      Write out a sum that computes the total area of these rectangles. You should reference for how this sum should be set up. In that formula, you should leave the function as a letter, but plug in the formulas that you just found for and .      As a last step for this part, we want to use the formula that we have for to get a sum that we can evaluate. Plug the formula that you got for into to get a sum expression that we can work with. Make sure you have parentheses as needed.    "
},
{
  "id": "wksht-integral-riemann-sum-7-1",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-integral-riemann-sum-7-1",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Now, we want to simplify the sum from the previous problem. To do so, we'll need some summation formulas: . Our goal with this process is to manipulate the expression so that it no longer has any summation symbols in it and only depends on (not ). Note: If you've been working in the packet so far, you'll want to move to separate paper for this part. There's definitely not enough space here.     Take your summation expression from the previous part and distribute out as much as you can. Distribute the squared to everything it is attached to, distribute the to everything, and move the to the right of each term. Your goal here should be something like where the are a combination of numbers and that do not involve .      Since the notation is addition, we know that we can split it up across addition, and can factor out constants, namely as long as does not depend on . (In this case, is allowed to involve , which it will). Combine these two ideas to convert this expression to something of the form where the are a combination of numbers and that do not involve .      Apply the formulas in to replace the summations in your previous step with formulas depending only on . You can simplify a bit if you want here but you do not have to.    "
},
{
  "id": "wksht-integral-riemann-sum-7-2",
  "level": "2",
  "url": "wksht-integral-riemann-sum.html#wksht-integral-riemann-sum-7-2",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Now, the last step in this process is to compute the actual area under the curve.     In , the actual area is defined as the limit as of the sum. In the last problem, we manipulated the sum to only depend on , which means we can take this limit. What value do we get here for the actual area under the curve? ( Hint: Think about horizontal asyptotes.)      Compare this answer to the approximate areas you got for 4 and 8 rectangles. Was your assumption correct as to if the approximate areas were too big or too small?    "
},
{
  "id": "wksht-fundamental-theorem",
  "level": "1",
  "url": "wksht-fundamental-theorem.html",
  "type": "Worksheet",
  "number": "",
  "title": "Fundamental Theorem of Calculus",
  "body": " Fundamental Theorem of Calculus     Dates  Assigned Date: December 7, 2026  Due Date: December 14, 2026   Objective  In this assignment, you will explore different applications of the Fundamental Theorem of Calculus. This will get into both Part 1 (differentiating an integral) and Part 2 (computing integrals using antiderivatives) You will complete and turn in the entire worksheet to Canvas.        Activity    Let be the function graphed below.               Compute and       Define . Find , , , and .      On what intervals within is increasing? On what intervals is decreasing?      At which values does have a local maximum?          Let be defined by . Find the equation of the tangent line to the graph of at .      Find the area under the graph of over the interval .      Show that the area under the graph of from to is always the same no matter what the value of is. Find the value of this area.     "
},
{
  "id": "wksht-fundamental-theorem-3-1-2",
  "level": "2",
  "url": "wksht-fundamental-theorem.html#wksht-fundamental-theorem-3-1-2",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Let be the function graphed below.               Compute and       Define . Find , , , and .      On what intervals within is increasing? On what intervals is decreasing?      At which values does have a local maximum?    "
},
{
  "id": "wksht-fundamental-theorem-4-1",
  "level": "2",
  "url": "wksht-fundamental-theorem.html#wksht-fundamental-theorem-4-1",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Let be defined by . Find the equation of the tangent line to the graph of at .   "
},
{
  "id": "wksht-fundamental-theorem-4-2",
  "level": "2",
  "url": "wksht-fundamental-theorem.html#wksht-fundamental-theorem-4-2",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Find the area under the graph of over the interval .   "
},
{
  "id": "wksht-fundamental-theorem-4-3",
  "level": "2",
  "url": "wksht-fundamental-theorem.html#wksht-fundamental-theorem-4-3",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Show that the area under the graph of from to is always the same no matter what the value of is. Find the value of this area.   "
},
{
  "id": "handout-trig",
  "level": "1",
  "url": "handout-trig.html",
  "type": "Handout",
  "number": "",
  "title": "Trigonometry Facts to Know",
  "body": " Trigonometry Facts to Know    Definitions of Trigonometric Functions      Sine   .    Cosine       Tangent       Secant       Cosecant       Cotangent           n=4       A  O  H   \\theta            Circle Trigonometry and Special Angles      ang = pi\/3.8  origin = (0,0)  px = (1,0)  pang = (cos(ang), sin(ang))  p2 = (cos(pi-ang), sin(pi-ang))  p4 = (cos(-ang), sin(-ang))       \\theta    (x,y) = (\\cos(\\theta), \\sin(\\theta))     \\theta    (-x,y)     -\\theta    (x,-y)          Special Angles of Trigonometric Functions                   Undefined       Undefined             is an even function; that is, .     is an odd function; that is, .    Shift Identities          Pythagorean Identities       Sum and Difference Identities  For any two angles and :     Double and Half Angle Formulas          Sum and Product Relations  Coming soon! (These are much less common but have a few niche applications.)    Inverse Trigonometric Functions  Coming soon! (We'll actually be working with these in a few weeks.)    "
},
{
  "id": "handout-trig-2-3-2-2",
  "level": "2",
  "url": "handout-trig.html#handout-trig-2-3-2-2",
  "type": "Table",
  "number": "338",
  "title": "Special Angles of Trigonometric Functions",
  "body": " Special Angles of Trigonometric Functions                   Undefined       Undefined       "
},
{
  "id": "handout-deriv",
  "level": "1",
  "url": "handout-deriv.html",
  "type": "Handout",
  "number": "",
  "title": "Derivative Facts to Know",
  "body": " Derivative Facts to Know    Definition of the Derivative  For a function , the derivative, computes the slope of the tangent line to the graph of at any given point. .    Derivative Formulas      Powers of       Exponential Functions       Sine       Cosine         Tangent       Secant       Cotangent       Cosecant           Derivative Combination Rules     Addition and Subtraction          Constant Multiples          Product Rule          Quotient Rule          Chain Rule               Implicit Differentiation  For an equation that is given in terms of mixed variables and , can find by differentiating the entire equation. Every time a derivative falls on , you get a multiplied to that term by the chain rule.    Derivative Formulas of Inverse Functions     Natural Logarithm       Other Logarithms       Other Exponentials       Inverse Sine       Inverse Tangent       Inverse Secant       Cofunction Relations                Linear Approximation  For a function the linear approximation to near is the tangent line to the graph of at : .    "
},
{
  "id": "homework",
  "level": "1",
  "url": "homework.html",
  "type": "Chapter",
  "number": "",
  "title": "Blank Homework",
  "body": " Blank Homework    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
