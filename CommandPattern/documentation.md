<!-- Main documentation: https://www.patterns.dev/vanilla/command-pattern/ -->
<!-- Reference documentation: https://www.carloscaballero.io/design-patterns-command/ -->

# What is Command Pattern?
--> Command Pattern based on the Encapsulate in Object-Oriented-Programing. In the detail, Command Pattern will create an abstract Command class as an interface and in that interface we usually has method named execute, which can be uesed to perform an action.  

# When to use this Pattern?
+, Need a command to have a life span independent of the original request.
+, Need to undo/redo operations. 
+, Need to structure a system around high-level operations.

# Why need to use this Pattern?
+, Cause the Command is independent so it can be sacale and tesing easier