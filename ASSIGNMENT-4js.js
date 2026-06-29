// Q1. Find the Product
function Find_Prod(arr, N) {
    let product = 1;

    for (let i = 0; i < N; i++) {
        product = product * arr[i];
    }

    return product;
}

// Q2. Find the Sum
function Find_Sum(arr, N) {
    let sum = 0;

    for (let i = 0; i < N; i++) {
        sum = sum + arr[i];
    }

    return sum;
}

// Q3. Count Occurrences
function findCount(N, K, arr) {
    let count = 0;

    for (let i = 0; i < N; i++) {
        if (arr[i] == K) {
            count++;
        }
    }

    return count;
}

// Q4. Even Odd
function findEvenOdd(N, arr) {
    let even = 0;
    let odd = 0;

    for (let i = 0; i < N; i++) {
        if (arr[i] % 2 == 0)
            even = even + arr[i];
        else
            odd = odd + arr[i];
    }

    return [even, odd];
}

// Q5. Find whether the number is present or not
function Find_Num(arr, N, M) {

    for (let i = 0; i < N; i++) {
        if (arr[i] == M)
            return "YES";
    }

    return "NO";
}

// Q6. Higher Age
function highAge(N, arr) {

    let ans = [];

    for (let i = 0; i < N; i++) {
        if (arr[i] >= 18)
            ans.push(arr[i]);
    }

    return ans;
}

// Q7. Increment the Array Elements
function Inc_Arr(arr, N) {

    for (let i = 0; i < N; i++) {
        arr[i] = arr[i] + 1;
    }

    return arr;
}

// Q8. Pass or Fail
function isAllPass(N, arr) {

    for (let i = 0; i < N; i++) {
        if (arr[i] < 32)
            return "NO";
    }

    return "YES";
}

// Q9. Unique Color Shirt
function Unique_Shirts(arr, N) {

    let count = 0;

    for (let i = 0; i < N; i++) {

        let freq = 0;

        for (let j = 0; j < N; j++) {
            if (arr[i] == arr[j]) {
                freq++;
            }
        }

        if (freq == 1) {
            count++;
        }
    }

    return count;
}

// Q10. Min and Max
function Min_Max(arr, N) {

    let min = arr[0];
    let max = arr[0];

    for (let i = 1; i < N; i++) {

        if (arr[i] < min) {
            min = arr[i];
        }

        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return [min, max];
}