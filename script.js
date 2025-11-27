// global variable
var tabCounter = 2; // Starts at 2 becasue the initial form is the first

$(document).ready(function()
{
  var tabs = $("#tabs").tabs();

  // need to create custom rules for greater than and less than check
  // greater than rule
  $.validator.addMethod("greaterThan", function(value, element, param)
  {
    var otherValue = $(param).val(); // this is the other value being compared to

    if (value === "" || otherValue === "") return true;
    // returns true so that it can skip this an allow the required flag handle it
    return Number(value) >= Number(otherValue);
  });

function makeSlider(sliderId, minInputId, maxInputId)
{
  $(sliderId).slider({
    min: -50,
    max: 50,
    range: true,
    values: [0, 5], // Default numbers for slider

    // helps update what's in the textbox
    slide: function(event, ui)
    {
      $(minInputId).val(ui.values[0]); // Left Knob
      $(maxInputId).val(ui.values[1]); // Right Knob
    },


  });

  // The Two-way binding
  // when user uses textbox
  $(minInputId + "," + maxInputId).on("change keyup", function()
  {
    var minVal = Number($(minInputId).val());
    var maxVal = Number($(maxInputId).val());

    $(sliderId).slider("values", [minVal, maxVal]); // update slider position
    
    // doing this to solve a bug where if you type max number first, then put a min
    // it would not flag if the number you put in min was larger than max
    $(minInputId).valid(); 
    $(maxInputId).valid();
      
  });
}

  // call the function to actually make the sliders
  makeSlider("#slider_X", "#Min_X", "#Max_X");
  makeSlider("#slider_Y", "#Min_Y", "#Max_Y");

  // selects the html form, and the .validate is the Jquery plugin
  $("form").validate(
  {
    // the rules below are essentially the if statment conditions
    rules:
    {
      Min_X:
      {
        required: true,
        number: true, // this makes sure it is a number
        // digits: true, // to keep inputs as integers, for slider THIS MAKES NEGATIVES NOT WORK
        // kept both in each one for two different error messages
        range: [-50, 50]
      },
      Max_X:
      {
        required: true,
        number: true,
        // digits: true, THIS MAKES NEGATIVES NOT WORK
        range: [-50, 50],
        greaterThan: "#Min_X" // this is how we use the custom rule I made
      },
      Min_Y:
      {
        required: true,
        number: true,
        // digits: true,
        range: [-50, 50]
      },
      Max_Y:
      {
        required: true,
        number: true,
        // digits: true,
        range: [-50, 50],
        greaterThan: "#Min_Y" // using the custom rule
      }
    },

    // This section is what the code displays if one of the rules are violated
    messages:
    {
      Min_X:
      {
        required: "Please enter a Minimum X value",
        number: "This must be a number",
        // digits: "Please keep it an integer",
        range: "Please enter a value between -50 and 50."
      },
      Max_X:
      {
        required: "Please enter a Maximum X value.",
        number: "This must be a number.",
        // digits: "Please keep it an integer",
        range: "Please enter a value between -50 and 50.",
        greaterThan: "Maximum X value must be greater than or larger than Minimum X value"
      },
      Min_Y:
      {
        required: "Please enter a Minimum Y value.",
        number: "This must be a number.",
        // digits: "Please keep it an integer",
        range: "Please enter a value between -50 and 50."
      },
      Max_Y:
      {
        required: "Please enter a Maximum Y value.",
        number: "This must be a number.",
        // digits: "Please keep it an integer",
        range: "Please enter a value between -50 and 50.",
        greaterThan: "Maximum Y value must be greater than or larger than Minimum Y value"
      }
    },

    // this only runs if all the inputs are valid 
    submitHandler: function(form)
    { 
      // Number() helps to ensure the math is done smoothly
      var minX = Number($('#Min_X').val());
      var maxX = Number($('#Max_X').val());
      var minY = Number($('#Min_Y').val());
      var maxY = Number($('#Max_Y').val());

      // createTable(minX, maxX, minY, maxY); // my function
      addTab(minX, maxX, minY, maxY);
      
      return false; // this line is equivalent to event.preventDefault();
      // keeps the page from reloading
    } 
  });


  // This is the code that makes the tabs delete
  tabs.on("click", "span.ui-icon-close", function()
  {
    var panel_num = $(this).closest("li").remove().attr("aria-controls");
    $("#" + panel_num).remove();
    tabs.tabs("refresh");
  });
  // For the delete all button
  $("#delete-all").on("click", function()
  {
    $("#tabs ul li:gt(0)").remove(); // this removes every tab except the parameters tab
    
    $("#tabs div[id^='tabs-']").not("#tabs-1").remove();// this removes the div elements that the tabs were in
    tabs.tabs("refresh");

    $(this).hide();  // hides the button after it is clicked, because all tabs are gone
  });


});


// split old createTable function to accompidate for tabs
function addTab(minX, maxX, minY, maxY)
{
  var tab_num = "tabs-" + tabCounter;
  var label = minX + "-" + maxX + " x " + minY + "-" + maxY;
  
  // this line creates the actual tab element with the x in the corner
  // creates an object like <a href="#3">Tab 3</a>
  var li = `<li><a href="#${tab_num}">${label}</a> <span class="ui-icon ui-icon-close" role="presentation"></span></li>`;
  
  // creates a div for the tab
  var tabContainer = `<div id="${tab_num}" class="table-container"></div>`;
  
  $("#tabs ul").append(li);
  $("#tabs").append(tabContainer);
  
  var table = generateTable(minX, maxX, minY, maxY);
  $("#" + tab_num).html(table);
  
  $("#tabs").tabs("refresh"); // this is to let the program know there is soemthing added
  $("#delete-all").show();
  var index = $("#tabs ul li").length - 1;
  $("#tabs").tabs("option", "active", index); // this line switches the user to the new tab
  // after hitting submit
  
  tabCounter++;
}

// makes the table in html code
function generateTable(minX, maxX, minY, maxY)
{
  var table = '<table id="multTable">';
  
  table += "<tr><th> </th>"; // first row
  for (var x = minX; x <= maxX; x++) // create column headers
  {
    table += `<th>${x}</th>`;
  }
  table += "</tr>";
  
  for (var y = minY; y <= maxY; y++) // makes row header
  {
    table += `<tr><th>${y}</th>`;
    for (var x = minX; x <= maxX; x++)
    {
      table += `<td>${x * y}</td>`; // the result
    }
    table += "</tr>";
  }
  table += "</table>";

  return table;
}
