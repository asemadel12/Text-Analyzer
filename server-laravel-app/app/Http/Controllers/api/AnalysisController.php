<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Services\AnalysisService;
use Illuminate\Http\Request;

class AnalysisController extends Controller
{
    private $analysisService;
    public function __construct(AnalysisService $analysisService)
    {
        $this->analysisService = $analysisService;
    }
    public function all(Request $request)
    {
        $result = $this->analysisService->all($request);
        return response()->json($result);
    }
    public function analyze(Request $request)
    {
        $result = $this->analysisService->analyze($request);
        return response()->json($result);
    }
    public function reanalyze($id)
    {
        $result = $this->analysisService->reanalyze($id);
        return response()->json($result);
    }
}
