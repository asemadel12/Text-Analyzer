<?php

use App\Http\Controllers\api\AnalysisController;
use App\Http\Controllers\api\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::post('/register', [AuthController::class, 'store']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/analyses/{id}/reanalyze', [AnalysisController::class, 'reanalyze']);
    Route::get('/PreviousResult', [AnalysisController::class, 'all']);
    Route::post('/analyze', [AnalysisController::class, 'analyze']);
});
