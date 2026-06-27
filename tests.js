const tests = {
  excel: {
    title: "📊 Excel Basics Test",
    fileName: "Excel_Basics_Test_Submission.txt",

    questions: [

      {
        question: "Q1. What is the difference between a Workbook and a Worksheet?",
        answer: `Workbook = Entire Excel file (.xlsx)

Worksheet = Individual sheet/tab inside workbook`
      },

      {
        question: "Q2. What is the shortcut to create a new worksheet?",
        answer: "Shift + F11"
      },

      {
        question: "Q3. What is the difference between relative and absolute cell references?",
        answer: `Relative: A1

Absolute: $A$1

Relative changes when copied.
Absolute remains fixed.`
      },

      {
        question: "Q4. What does Ctrl + T do?",
        answer: `Converts a range into an Excel Table.

Benefits:
• Auto filters
• Structured references
• Dynamic ranges`
      },

      {
        question: "Q5. What does Freeze Panes do?",
        answer: "Keeps selected rows/columns visible while scrolling."
      },

      {
        question: "Q6. What formula calculates the sum of A1:A10?",
        answer: "=SUM(A1:A10)"
      },

      {
        question: "Q7. What formula counts cells containing numbers?",
        answer: "=COUNT(A1:A10)"
      },

      {
        question: "Q8. What formula counts non-empty cells?",
        answer: "=COUNTA(A1:A10)"
      },

      {
        question: "Q9. Difference between COUNT and COUNTA?",
        answer: `COUNT → Numbers only

COUNTA → All non-empty cells`
      },

      {
        question: "Q10. Formula to find average?",
        answer: "=AVERAGE(A1:A10)"
      },

      {
        question: "Q11. If score is greater than 40, show Pass else Fail.",
        answer: '=IF(A1>40,"Pass","Fail")'
      },

      {
        question: "Q12. What does AND function do?",
        answer: `Returns TRUE only when all conditions are true.

Example:
=AND(A1>50,B1>50)`
      },

      {
        question: "Q13. What does OR function do?",
        answer: "Returns TRUE if any condition is true."
      },

      {
        question: "Q14. Age ≥18 and Salary ≥25000 → Eligible else Not Eligible.",
        answer: '=IF(AND(A1>=18,B1>=25000),"Eligible","Not Eligible")'
      },

      {
        question: "Q15. What is VLOOKUP used for?",
        answer: "Searches vertically and returns matching value."
      },

      {
        question: "Q16. Syntax of VLOOKUP?",
        answer: "=VLOOKUP(lookup_value,table_array,col_index,FALSE)"
      },

      {
        question: "Q17. Why is XLOOKUP better than VLOOKUP?",
        answer: `• Can search left/right
• Easier syntax
• More flexible
• Handles errors better`
      },

      {
        question: "Q18. Formula using XLOOKUP to find salary by employee ID?",
        answer: "=XLOOKUP(A2,E:E,F:F)"
      },

      {
        question: "Q19. Function to remove extra spaces?",
        answer: "=TRIM(A1)"
      },

      {
        question: "Q20. Convert text to uppercase?",
        answer: "=UPPER(A1)"
      },

      {
        question: "Q21. Convert text to lowercase?",
        answer: "=LOWER(A1)"
      },

      {
        question: "Q22. Extract first 5 characters?",
        answer: "=LEFT(A1,5)"
      },

      {
        question: "Q23. Extract last 4 characters?",
        answer: "=RIGHT(A1,4)"
      },

      {
        question: "Q24. Join first and last name?",
        answer: `=A1&" "&B1

OR

=CONCAT(A1," ",B1)`
      },

      {
        question: "Q25. What is a Pivot Table?",
        answer: "Tool for summarizing large datasets quickly."
      },

      {
        question: "Q26. Can Pivot Tables calculate totals by department?",
        answer: `Yes.

Rows → Department

Values → Sum(Salary)`
      },

      {
        question: "Q27. Difference between Rows and Values in Pivot Table?",
        answer: `Rows → Categories

Values → Calculations`
      },

      {
        question: "Q28. Best chart for trends over time?",
        answer: "Line Chart"
      },

      {
        question: "Q29. Best chart for category comparison?",
        answer: "Bar Chart / Column Chart"
      },

      {
        question: "Q30. Best chart for percentage distribution?",
        answer: "Pie Chart (small categories only)"
      },

      {
        question: "Q31. Employee data has duplicates. How remove them?",
        answer: "Data → Remove Duplicates"
      },

      {
        question: "Q32. Sales column contains blanks. How identify?",
        answer: `Go To Special → Blanks

OR

Filter → Blank`
      },

      {
        question: "Q33. How find top 10 highest sales?",
        answer: `Sort Descending

OR

Filter → Top 10`
      },

      {
        question: "Q34. What is Conditional Formatting?",
        answer: `Automatically formats cells based on rules.

Example:

Red for low sales

Green for high sales`
      },

      {
        question: "Q35. What is the difference between Sort and Filter?",
        answer: `Sort → Rearranges data

Filter → Hides unwanted rows`
      }

    ]
  }
};