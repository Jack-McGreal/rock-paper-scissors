Part 1:
declare a function called getcomputerchoice.
generate a random number between 0 and 1.
if number is <=1/3:
    return rock.

else, if number is >1/3 but <= 2/3:
    return paper.

else:
    return scissors.

Part 2:
declare a function called getHumanChoice.
let turn = prompt('whats your turn?')
    return turn

Part 3:
declare a function called playround with humanChoice & computerChoice. 
make constant humanchoice equal to gethumanchoice and make it lowercase plus 1.

if humanchoice is equal to computer choice:
    return same.
 
 else, if humanchoice is paper and computerchoice rock:
    add 1 to humanchoice;
    log rock paper beats rock

else, if humanchoice is rock and computerchoice scissor:
    add 1 to humanchoice;
    log rock rock beats scissors

else, if humanchoice is scissors and computerchoice paper:
    add 1 to humanchoice;
    log rock scissors beats paper