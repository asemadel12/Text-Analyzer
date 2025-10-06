<?php

namespace App\Services;

use App\Models\Analyze;
use App\Models\User;
use Illuminate\Http\Client\ResponseSequence;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;

class AnalysisService
{
    public function all($request)
    {
        $user = auth()->user();
        $userId = $user->id;
        $q = $request->query('q');
        $label = $request->query('label');
        $perPage = (int)($request->query('per_page', 10));
        $perPage = $perPage > 0 ? $perPage : 10;
        $query = Analyze::where('user_id', $userId)->orderByDesc('created_at');
        if ($q) {
            $query->where('text', 'like', "%{$q}%");
        }
        if ($label) {
            $query->where('label', $label);
        }

        return $query->paginate($perPage);
    }
    public function analyze($request)
    {
        $data = $request->validate([
            'text' => 'required|string|min:1',
        ]);
        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . config('services.huggingface.token'),
        ])->post(config('services.huggingface.url'), [
            'inputs' => $data['text'],
            'parameters' => [
                'candidate_labels' => ['sport', 'finance', 'neutral']
            ]
        ]);
        $labels = $response['labels'];
        $scores = $response['scores'];
        $maxIndex = array_keys($scores, max($scores))[0];

        $user = auth()->user();
        $userId = $user->id;
        $this->store([
            'label' => $labels[$maxIndex],
            'confidence' => $scores[$maxIndex],
            'user_id' => $userId,
            'text' => $data['text']
        ]);
        return [
            'label' => $labels[$maxIndex],
            'confidence' => $scores[$maxIndex]
        ];
    }
    public function store($data)
    {
        Analyze::create($data);
    }
    public function reanalyze($id)
    {
        $user = auth()->user();
        $row = Analyze::where('user_id', $user->id)->findOrFail($id);

        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . config('services.huggingface.token'),
        ])->post(config('services.huggingface.url'), [
            'inputs' => $row->text,
            'parameters' => [
                'candidate_labels' => ['sport', 'finance', 'neutral']
            ]
        ]);
        $data = $response->json();
        $labels = $data['labels'];
        $scores = $data['scores'];
        $maxIndex = array_keys($scores, max($scores))[0];
        $row->label = $labels[$maxIndex];
        $row->confidence = $scores[$maxIndex];
        $row->touch();
        $row->save();

        return [
            'label' => $row->label,
            'confidence' => $row->confidence
        ];
    }
}
