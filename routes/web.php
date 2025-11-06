<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('index');
})->name('inicio');

Route::get('/login', function () {
    return view('login');
})->name('login');

Route::get('/galeria', function () {
    return view('galeria');
})->name('galeria');

