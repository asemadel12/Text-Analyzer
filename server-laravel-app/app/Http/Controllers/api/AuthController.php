<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Services\AuthService;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    private $authService;
    public function __construct(AuthService $authService)
    {
        $this->authService = $authService;
    }
    public function store(Request $request)
    {
        $result = $this->authService->store($request);
        return response()->json($result, 200);
    }
    public function login(Request $request)
    {
        $result = $this->authService->login($request);
        return response()->json($result, 200);
    }
}
